// Asset: bakery_pastry_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sub-Category: culinary_food

export const meta = {
  id: 'bakery_pastry_tray',
  name: 'Bakery Pastry Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_platter', 'customizable_colorway'],
  sceneTags: ['bakery', 'pastry', 'tray', 'croissant', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for holding or placing the bakery pastry tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'french_patisserie',
      options: ['french_patisserie', 'matcha_kyoto', 'berry_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.65,
      step: 0.03
    },
    pastryDensity: {
      type: 'select',
      group: 'structure',
      default: 'full_assortment',
      options: ['light_snack', 'full_assortment', 'grand_feast']
    },
    hasTongsAndCard: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'French Patisserie Tray',
      values: {
        colorway: 'french_patisserie', accentColor: '', trayWidth: 0.56,
        pastryDensity: 'full_assortment', hasTongsAndCard: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Morning Snack Tray',
      values: {
        colorway: 'matcha_kyoto', accentColor: '', trayWidth: 0.44,
        pastryDensity: 'light_snack', hasTongsAndCard: false, nightMode: false, scale: 0.82
      }
    },
    grand_max: {
      label: 'Grand Baker Platter',
      values: {
        colorway: 'berry_bistro', accentColor: '', trayWidth: 0.65,
        pastryDensity: 'grand_feast', hasTongsAndCard: true, nightMode: false, scale: 1.20
      }
    },
    night_or_state: {
      label: 'Evening Bistro Display',
      values: {
        colorway: 'french_patisserie', accentColor: '#FF9E2C', trayWidth: 0.53,
        pastryDensity: 'full_assortment', hasTongsAndCard: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimalist Matcha Board',
      values: {
        colorway: 'matcha_kyoto', accentColor: '#FF3B6B', trayWidth: 0.59,
        pastryDensity: 'grand_feast', hasTongsAndCard: false, nightMode: false, scale: 1.0
      }
    }
  },
  relatedAssets: [
    'artisan_espresso_cup',
    'glazed_donut_box',
    'rustic_sourdough_loaf',
    'brass_bakery_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['french_patisserie', 'matcha_kyoto', 'berry_bistro'], 'french_patisserie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.44, 0.65, 0.56);
  const pastryDensity = pick(options.pastryDensity, ['light_snack', 'full_assortment', 'grand_feast'], 'full_assortment');
  const hasTongsAndCard = options.hasTongsAndCard !== undefined ? Boolean(options.hasTongsAndCard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, pastryDensity, hasTongsAndCard, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    french_patisserie: {
      wood: '#9C6B3F', brass: '#D4A24C', crust: '#D98E42', crustDark: '#A85C24',
      glaze: '#C93B4B', icing: '#FFF6E5', macaron: '#F29CB0', berry: '#B82542',
      parchment: '#F7EFE1', slate: '#363C45', lamp: '#FF9E2C'
    },
    matcha_kyoto: {
      wood: '#7A5434', brass: '#C8A45D', crust: '#D4924A', crustDark: '#9A5B26',
      glaze: '#4D9B52', icing: '#FAF5E8', macaron: '#8CC87A', berry: '#D9435A',
      parchment: '#F4F0E0', slate: '#2E3632', lamp: '#FFB84D'
    },
    berry_bistro: {
      wood: '#6E4726', brass: '#E0B254', crust: '#DF9446', crustDark: '#A65822',
      glaze: '#9E2B6B', icing: '#FFF2F6', macaron: '#C98EE8', berry: '#5E2478',
      parchment: '#FAF0EB', slate: '#3B323E', lamp: '#FF8A4C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.french_patisserie;
  const glazeHex = resolveHex(accentColor, pal.glaze);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const trayW = trayWidth * S;
  const trayD = trayW * 0.72;
  const trayH = 0.044 * S;
  const footH = 0.012 * S;
  const wallBorder = 0.030 * S;
  const recessDepth = 0.024 * S;
  const innerW = trayW - wallBorder * 2;
  const innerD = trayD - wallBorder * 2;
  const recessFloorY = footH + trayH - recessDepth;
  const paperH = 0.004 * S;
  const pastryBaseY = recessFloorY + paperH;
  const rSlot = Math.min(innerW * 0.132, innerD * 0.195);
  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallBorder, recessDepth,
    innerW, innerD, recessFloorY, paperH, pastryBaseY, rSlot
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matCrust = makeMat('mat_pastry_crust', 'organic_skin', { color: pal.crust, roughness: 0.72, metalness: 0.0, aoMode: 'warm' });
  const matCrustDark = makeMat('mat_pastry_crust_dark', 'organic_skin', { color: pal.crustDark, roughness: 0.68, metalness: 0.0, aoMode: 'warm' });
  const matGlaze = makeMat('mat_pastry_glaze', 'primary_surface', {
    color: glazeHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.12
  });
  const matIcing = makeMat('mat_pastry_icing', 'secondary_trim', { color: pal.icing, roughness: 0.22, metalness: 0.02, aoMode: 'warm' });
  const matMacaron = makeMat('mat_macaron_shell', 'cloth_accent', { color: pal.macaron, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
  const matBerry = makeMat('mat_pastry_berry', 'primary_surface', { color: pal.berry, roughness: 0.16, metalness: 0.05 });
  const matMint = makeMat('mat_mint_leaf', 'organic_skin', { color: '#3E9B4F', roughness: 0.54, metalness: 0.02 });
  const matParchment = makeMat('mat_tray_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth' });
  const matSlate = makeMat('mat_chalk_slate', 'secondary_trim', { color: pal.slate, roughness: 0.64, metalness: 0.04 });
  const matLamp = makeMat('mat_cafe_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.french_patisserie;
    const gHex = rHex(applied.accentColor, p.glaze);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_pastry_crust) matByName.mat_pastry_crust.color.set(p.crust);
    if (matByName.mat_pastry_crust_dark) matByName.mat_pastry_crust_dark.color.set(p.crustDark);
    if (matByName.mat_pastry_glaze) matByName.mat_pastry_glaze.color.set(gHex);
    if (matByName.mat_pastry_icing) matByName.mat_pastry_icing.color.set(p.icing);
    if (matByName.mat_macaron_shell) matByName.mat_macaron_shell.color.set(p.macaron);
    if (matByName.mat_pastry_berry) matByName.mat_pastry_berry.color.set(p.berry);
    if (matByName.mat_tray_parchment) matByName.mat_tray_parchment.color.set(p.parchment);
    if (matByName.mat_chalk_slate) matByName.mat_chalk_slate.color.set(p.slate);
    if (matByName.mat_cafe_lamp) {
      matByName.mat_cafe_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_cafe_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_cafe_lamp, lHex, 1.35);
    }
  });

  // 1. Primary Recessed Wooden Bakery Tray + Feet + Brass Hardware
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallBorder, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_wood_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.55], [0.020 * S, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 10);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), 0, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.010 * S));
      animGroup.add(corner);
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.trayW * 0.5 - 0.008 * S);
    const hOut = sx * (L.trayW * 0.5 + 0.032 * S);
    const hy = L.footH + L.trayH * 0.62;
    const hSpan = L.trayD * 0.24;
    const handleGeo = makeTaperedTube([
      [hx, hy, -hSpan], [hOut, hy + 0.006 * S, -hSpan * 0.72],
      [hOut, hy + 0.008 * S, 0], [hOut, hy + 0.006 * S, hSpan * 0.72], [hx, hy, hSpan]
    ], 0.0075 * S, 14, 8);
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matBrass)));
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const stud = makeMesh(`tray_handle_stud_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(sx * (L.trayW * 0.5 + 0.004 * S), hy, sz * hSpan);
      animGroup.add(stud);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // Front Brass Nameplate + Localized Night Bistro Bead
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const frontPlate = markNamedPart(makeMesh('tray_front_plaque', plateGeo, matBrass));
  frontPlate.position.set(0, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.005 * S);
  animGroup.add(frontPlate);
  plateGeo.dispose();

  for (const sx of [-1, 1]) {
    const rMesh = makeMesh(`tray_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rMesh.position.set(sx * 0.046 * S, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.011 * S);
    animGroup.add(rMesh);
  }
  rivetGeo.dispose();

  const bistroBeadGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const bistroBead = markNamedPart(makeMesh('tray_bistro_accent_bead', bistroBeadGeo, matLamp, false));
  bistroBead.position.set(0, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.011 * S);
  animGroup.add(bistroBead);
  bistroBeadGeo.dispose();

  // Parchment Liner + Gingham Wax-Paper Decal
  const paperGeo = makeRoundedBox(L.innerW - 0.014 * S, L.paperH, L.innerD - 0.014 * S, 0.002 * S, {
    segments: 1, smoothness: 2.6, flatAxes: ['y']
  });
  const paperMesh = markNamedPart(makeMesh('tray_parchment_liner', paperGeo, matParchment));
  paperMesh.position.set(0, L.recessFloorY + L.paperH * 0.5, 0);
  animGroup.add(paperMesh);
  paperGeo.dispose();

  const matPaperDecal = makeCanvasDecal('mat_parchment_gingham', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF4E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(205, 162, 118, 0.22)';
    const step = 32;
    for (let x = 0; x < w; x += step * 2) ctx2d.fillRect(x, 0, step, h);
    for (let y = 0; y < h; y += step * 2) ctx2d.fillRect(0, y, w, step);
    ctx2d.strokeStyle = 'rgba(156, 107, 63, 0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });
  mountSurfaceDecal('tray_parchment_print', paperMesh, matPaperDecal, [L.innerW - 0.024 * S, L.innerD - 0.024 * S], {
    face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 2. Sculpted Artisan Pastries (Zone-Guaranteed Non-Overlapping Builders)
  const addCroissant = (name, cx, cz, rotY) => {
    const grp = new THREE.Group();
    grp.name = name;
    const rC = L.rSlot * 0.92;
    const pts = [];
    const rads = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      const ang = (u - 0.5) * Math.PI * 0.96;
      const arch = Math.sin(u * Math.PI);
      pts.push([Math.sin(ang) * rC * 0.94, rC * (0.20 + 0.16 * arch), (Math.cos(ang) - 0.62) * rC * 0.85]);
      rads.push(rC * (0.14 + 0.28 * Math.pow(arch, 0.75)));
    }
    const bodyGeo = makeTaperedTube(pts, rads, 16, 10);
    grp.add(markNamedPart(makeMesh(`${name}_body`, bodyGeo, matCrust)));
    bodyGeo.dispose();

    for (const [ri, uFrac] of [[1, 0.32], [2, 0.50], [3, 0.68]]) {
      const ang = (uFrac - 0.5) * Math.PI * 0.96;
      const arch = Math.sin(uFrac * Math.PI);
      const rBand = rC * (0.17 + 0.27 * Math.pow(arch, 0.75));
      const bandGeo = new THREE.TorusGeometry(rBand, rC * 0.055, 6, 12);
      const band = makeMesh(`${name}_fold_${ri}`, bandGeo, matCrustDark);
      band.position.set(Math.sin(ang) * rC * 0.92, rC * (0.21 + 0.16 * arch), (Math.cos(ang) - 0.62) * rC * 0.82);
      band.rotation.y = ang + Math.PI * 0.5;
      grp.add(band);
      bandGeo.dispose();
    }
    grp.position.set(cx, L.pastryBaseY - 0.004 * S, cz);
    grp.rotation.set((rand() - 0.5) * 0.06, rotY + (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.06);
    animGroup.add(grp);
  };

  const addBerryDanish = (name, cx, cz) => {
    const grp = new THREE.Group();
    grp.name = name;
    const rT = L.rSlot * 0.84;
    const hT = rT * 0.64;
    const tartGeo = makeLatheProfile([
      [0, 0], [rT * 0.78, 0], [rT, hT * 0.48], [rT * 0.96, hT],
      [rT * 0.74, hT * 1.05], [rT * 0.62, hT * 0.68], [0, hT * 0.62]
    ], 16);
    grp.add(markNamedPart(makeMesh(`${name}_shell`, tartGeo, matCrust)));
    tartGeo.dispose();

    const jamGeo = makeLatheProfile([
      [0, hT * 0.58], [rT * 0.64, hT * 0.58], [rT * 0.62, hT * 0.86], [0, hT * 0.94]
    ], 14);
    grp.add(makeMesh(`${name}_jam`, jamGeo, matGlaze));
    jamGeo.dispose();

    const berryGeo = makeSmoothBlob(rT * 0.21, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.2, scaleY: 0.92, seed: 11 });
    for (const [bi, bx, bz] of [[1, -0.22, 0.14], [2, 0.22, 0.12], [3, 0.0, -0.22]]) {
      const b = makeMesh(`${name}_berry_${bi}`, berryGeo, matBerry);
      b.position.set(bx * rT, hT * 0.95, bz * rT);
      grp.add(b);
    }
    berryGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0], [rT * 0.14, rT * 0.12], [0, rT * 0.34], [-rT * 0.14, rT * 0.12]
    ], 0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 });
    const leaf = makeMesh(`${name}_mint`, leafGeo, matMint);
    leaf.position.set(rT * 0.06, hT * 1.08, -rT * 0.04);
    leaf.rotation.set(0.28, 0.6, -0.22);
    grp.add(leaf);
    leafGeo.dispose();

    grp.position.set(cx, L.pastryBaseY - 0.004 * S, cz);
    grp.rotation.y = (rand() - 0.5) * 0.5;
    animGroup.add(grp);
  };

  const addCinnamonRoll = (name, cx, cz) => {
    const grp = new THREE.Group();
    grp.name = name;
    const rR = L.rSlot * 0.80;
    const hR = rR * 0.82;
    const bunGeo = makeLatheProfile([
      [0, 0], [rR * 0.84, 0], [rR, hR * 0.38], [rR * 0.95, hR * 0.86], [rR * 0.72, hR], [0, hR * 0.96]
    ], 16);
    grp.add(markNamedPart(makeMesh(`${name}_bun`, bunGeo, matCrust)));
    bunGeo.dispose();

    const swirlPts = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      const a = u * Math.PI * 3.2;
      const rad = rR * 0.72 * (1 - u * 0.82);
      swirlPts.push([Math.cos(a) * rad, hR * (0.94 + 0.08 * u), Math.sin(a) * rad]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, rR * 0.11, 18, 6);
    grp.add(makeMesh(`${name}_swirl`, swirlGeo, matCrustDark));
    swirlGeo.dispose();

    const icingGeo = makeSmoothBlob(rR * 0.66, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.5, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 23
    });
    const icing = makeMesh(`${name}_icing`, icingGeo, matIcing);
    icing.position.set(0, hR * 1.02, 0);
    grp.add(icing);
    icingGeo.dispose();

    grp.position.set(cx, L.pastryBaseY - 0.004 * S, cz);
    grp.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.05);
    animGroup.add(grp);
  };

  const addMacaronStack = (name, cx, cz, stacked) => {
    const grp = new THREE.Group();
    grp.name = name;
    const rM = L.rSlot * 0.62;
    const hM = rM * 0.42;
    const shellGeo = makeLatheProfile([
      [0, 0], [rM * 0.94, 0], [rM, hM * 0.35], [rM * 0.84, hM * 0.88], [0, hM]
    ], 14);
    const creamGeo = makeLatheProfile([
      [0, 0], [rM * 0.92, 0], [rM * 0.96, hM * 0.28], [rM * 0.90, hM * 0.52], [0, hM * 0.52]
    ], 14);

    const buildOne = (prefix, yBase, tiltZ, rotY) => {
      const mGrp = new THREE.Group();
      const bot = makeMesh(`${prefix}_bot`, shellGeo, matMacaron);
      bot.rotation.x = Math.PI;
      bot.position.y = hM;
      mGrp.add(bot);
      const crm = makeMesh(`${prefix}_cream`, creamGeo, matIcing);
      crm.position.y = hM * 0.88;
      mGrp.add(crm);
      const top = makeMesh(`${prefix}_top`, shellGeo, matMacaron);
      top.position.y = hM * 1.32;
      mGrp.add(top);
      mGrp.position.set(0, yBase, 0);
      mGrp.rotation.set(0, rotY, tiltZ);
      grp.add(mGrp);
    };

    buildOne(`${name}_lower`, 0, 0, 0.2);
    if (stacked) buildOne(`${name}_upper`, hM * 2.18, 0.07, 0.85);
    shellGeo.dispose();
    creamGeo.dispose();

    grp.position.set(cx, L.pastryBaseY - 0.003 * S, cz);
    animGroup.add(grp);
  };

  const xCol = L.innerW * 0.30;
  const zRow = L.innerD * 0.235;
  if (pastryDensity === 'light_snack') {
    addCroissant('pastry_croissant_1', -xCol * 0.95, 0.01 * S, 0.25);
    addBerryDanish('pastry_danish_1', 0, -0.01 * S);
    addCinnamonRoll('pastry_roll_1', xCol * 0.95, 0.01 * S);
  } else if (pastryDensity === 'full_assortment') {
    addCroissant('pastry_croissant_1', -xCol, zRow, 0.18);
    addCroissant('pastry_croissant_2', 0, zRow, -0.14);
    addBerryDanish('pastry_danish_1', xCol, zRow);
    addCinnamonRoll('pastry_roll_1', -xCol * 0.58, -zRow);
    addMacaronStack('pastry_macaron_1', xCol * 0.58, -zRow, true);
  } else {
    addCroissant('pastry_croissant_1', -xCol, zRow, 0.22);
    addBerryDanish('pastry_danish_1', 0, zRow);
    addCinnamonRoll('pastry_roll_1', xCol, zRow);
    addCinnamonRoll('pastry_roll_2', -xCol, -zRow);
    addCroissant('pastry_croissant_2', 0, -zRow, -0.20);
    addBerryDanish('pastry_danish_2', xCol, -zRow);
    addMacaronStack('pastry_macaron_1', -xCol * 0.50, 0, false);
  }

  // 3. Optional Bakery Price Card Standee & Brass Tongs (Structure Knob)
  if (hasTongsAndCard) {
    const cardX = -L.trayW * 0.26;
    const cardZ = -L.trayD * 0.5 + L.wallBorder * 0.5;
    const cardBaseY = L.footH + L.trayH;

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.8));
    const clipMesh = makeMesh('card_rim_clip', clipGeo, matBrass);
    clipMesh.position.set(cardX, cardBaseY + 0.006 * S, cardZ);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const stemGeo = makeTaperedTube([[cardX, cardBaseY + 0.012 * S, cardZ], [cardX, cardBaseY + 0.068 * S, cardZ]], 0.0045 * S, 6, 8);
    animGroup.add(makeMesh('card_stand_stem', stemGeo, matBrass));
    stemGeo.dispose();

    const cardW = 0.135 * S;
    const cardH = 0.072 * S;
    const cardGrp = new THREE.Group();
    cardGrp.position.set(cardX, cardBaseY + 0.092 * S, cardZ);
    cardGrp.rotation.set(-0.20, 0.14, 0);

    const cardFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW + 0.012 * S, cardH + 0.012 * S, 0.009 * S, 0.004 * S, 1, 2.6));
    cardGrp.add(makeMesh('card_brass_frame', cardFrameGeo, matBrass));
    cardFrameGeo.dispose();

    const cardSlateGeo = makeRoundedBox(cardW, cardH, 0.011 * S, 0.003 * S, 1, 2.6);
    const cardSlate = markNamedPart(makeMesh('bakery_price_card', cardSlateGeo, matSlate));
    cardGrp.add(cardSlate);
    cardSlateGeo.dispose();

    const cardLampGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
    const cardLamp = makeMesh('card_top_lamp', cardLampGeo, matLamp, false);
    cardLamp.position.set(0, cardH * 0.5 + 0.010 * S, 0.002 * S);
    cardGrp.add(cardLamp);
    cardLampGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_bakery_card_text', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2F36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.36, w - 36);
      ctx2d.fillStyle = '#F2C15A';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('PATISSERIE', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04, transparent: false });
    mountSurfaceDecal('bakery_card_label', cardSlate, matCardDecal, [cardW * 0.90, cardH * 0.86], {
      face: '+z', surfaceOffset: 0.003 * S, parent: cardGrp
    });
    animGroup.add(cardGrp);

    // Sculpted Brass Bakery Tongs Hooked Cleanly Over Rear-Right Rim
    const tongX = L.trayW * 0.24;
    const tongY = L.footH + L.trayH + 0.010 * S;
    const tongZ = -L.trayD * 0.5 + L.wallBorder * 0.5;
    const tongArmA = makeTaperedTube([
      [tongX - 0.008 * S, tongY + 0.006 * S, tongZ - 0.020 * S],
      [tongX + 0.032 * S, tongY + 0.010 * S, tongZ - 0.004 * S],
      [tongX + 0.088 * S, tongY + 0.004 * S, tongZ + 0.010 * S]
    ], [0.005 * S, 0.0045 * S, 0.0065 * S], 12, 6, { profile: 'strap' });
    const tongArmB = makeTaperedTube([
      [tongX - 0.008 * S, tongY + 0.006 * S, tongZ - 0.020 * S],
      [tongX + 0.030 * S, tongY + 0.012 * S, tongZ - 0.022 * S],
      [tongX + 0.086 * S, tongY + 0.006 * S, tongZ - 0.026 * S]
    ], [0.005 * S, 0.0045 * S, 0.0065 * S], 12, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('bakery_tongs_arm_a', tongArmA, matBrass)));
    animGroup.add(makeMesh('bakery_tongs_arm_b', tongArmB, matBrass));
    tongArmA.dispose();
    tongArmB.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.9, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bakery_pastry_tray',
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