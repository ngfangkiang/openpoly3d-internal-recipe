// Asset: farm_grain_sack | Pack: farm | OpenPoly3D V1.0 Recipe
// Plump vinyl-diorama burlap grain sack with optional open grain mound, carved wooden scoop, slatted pallet, wheat sheaf, and brass barn lantern.

export const meta = {
  id: 'farm_grain_sack',
  name: 'Farm Grain Sack',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'farm_prop', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['farm', 'grain', 'sack', 'harvest', 'burlap', 'wheat', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the grain sack for stacking small farm props or harvest pickups',
    front_entry: 'Front base anchor for adjacent scatter props or barn placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'rustic_oats', 'coffee_roast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    openTop: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasSideBundle: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Harvest Sack',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.0, openTop: false, hasSideBundle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oat Sack',
      values: { colorway: 'rustic_oats', accentColor: '', sackFullness: 0.85, openTop: false, hasSideBundle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Grain Mound',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.20, openTop: true, hasSideBundle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Lit Roast Sack',
      values: { colorway: 'coffee_roast', accentColor: '#FF9E2C', sackFullness: 1.05, openTop: false, hasSideBundle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Scoop Oat Sack',
      values: { colorway: 'rustic_oats', accentColor: '#D4A24C', sackFullness: 0.95, openTop: true, hasSideBundle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'farm_wooden_wheelbarrow',
    'farm_hay_bale_stack',
    'farm_harvest_crate',
    'farm_timber_windmill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'rustic_oats', 'coffee_roast'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.80, 1.25, 1.0);
  const openTop = Boolean(options.openTop);
  const hasSideBundle = options.hasSideBundle !== undefined ? Boolean(options.hasSideBundle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, openTop, hasSideBundle, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    golden_wheat: {
      burlap: '#C9A875', patch: '#B58E58', rope: '#A67C46', grain: '#E8B84B',
      wood: '#9C6B3F', darkWood: '#6E4726', cloth: '#C93B4B', brass: '#D4A24C',
      glow: '#FF9E2C', stampBg: '#B89562', stampInk: '#5E3B1C', label: 'HARVEST'
    },
    rustic_oats: {
      burlap: '#D4C2A1', patch: '#BCA47C', rope: '#9A7B52', grain: '#E3CFA0',
      wood: '#8F623B', darkWood: '#5E3D22', cloth: '#3B8C5A', brass: '#C99B48',
      glow: '#FFAE38', stampBg: '#C4B18E', stampInk: '#4A3A28', label: 'FARM OATS'
    },
    coffee_roast: {
      burlap: '#B89468', patch: '#96724A', rope: '#7E5B36', grain: '#5C3A21',
      wood: '#7A4E2D', darkWood: '#4E311B', cloth: '#2F6FD6', brass: '#D9A64C',
      glow: '#FF9E2C', stampBg: '#A68256', stampInk: '#3D2414', label: 'MILL ROAST'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rSack = 0.28 * sackFullness * S;
  const sackH = (openTop ? 0.68 : 0.84) * (0.90 + 0.10 * sackFullness) * S;
  const runnerH = 0.048 * S;
  const slatH = 0.026 * S;
  const palletH = runnerH + slatH;
  const palletW = Math.max(0.96 * S, rSack * 2.15 + 0.34 * S);
  const palletD = Math.max(0.84 * S, rSack * 1.95 + 0.24 * S);
  const yBase = hasSideBundle ? (palletH - 0.008 * S) : 0;
  const sackX = hasSideBundle ? -0.10 * S : 0;
  const sackZ = hasSideBundle ? -0.04 * S : 0;
  const rNeck = rSack * (openTop ? 0.68 : 0.38);
  const neckY = yBase + sackH * (openTop ? 0.78 : 0.74);
  const rLantern = 0.082 * S;
  const lanX = palletW * 0.5 - 0.14 * S;
  const lanZ = palletD * 0.5 - 0.14 * S;

  const L = strictLayout({
    S, rSack, sackH, runnerH, slatH, palletH, palletW, palletD,
    yBase, sackX, sackZ, rNeck, neckY, rLantern, lanX, lanZ
  });

  const matBurlap = makeMat('mat_sack_burlap', 'primary_surface', {
    color: pal.burlap, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPatch = makeMat('mat_sack_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGrain = makeMat('mat_sack_grain', 'primary_surface', {
    color: pal.grain, roughness: 0.70, metalness: 0.02, microKind: 'cork'
  });
  const matWood = makeMat('mat_farm_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matDarkWood = makeMat('mat_farm_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matCloth = makeMat('mat_farm_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_farm_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_farm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLanternGlow = makeMat('mat_farm_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_sack_grain) matByName.mat_sack_grain.color.set(p.grain);
    if (matByName.mat_farm_wood) matByName.mat_farm_wood.color.set(p.wood);
    if (matByName.mat_farm_dark_wood) matByName.mat_farm_dark_wood.color.set(p.darkWood);
    if (matByName.mat_farm_cloth) matByName.mat_farm_cloth.color.set(p.cloth);
    if (matByName.mat_farm_brass) matByName.mat_farm_brass.color.set(p.brass);
    if (matByName.mat_farm_lantern_glow) {
      matByName.mat_farm_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_farm_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_farm_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Primary Slumped Burlap Sack Body
  const sackProfile = openTop
    ? [
        [0, 0],
        [L.rSack * 0.78, 0],
        [L.rSack * 0.96, L.sackH * 0.10],
        [L.rSack * 1.04, L.sackH * 0.28],
        [L.rSack * 0.98, L.sackH * 0.50],
        [L.rSack * 0.84, L.sackH * 0.70],
        [L.rNeck * 1.02, L.sackH * 0.82],
        [L.rNeck * 0.86, L.sackH * 0.84],
        [0, L.sackH * 0.76]
      ]
    : [
        [0, 0],
        [L.rSack * 0.78, 0],
        [L.rSack * 0.97, L.sackH * 0.09],
        [L.rSack * 1.05, L.sackH * 0.26],
        [L.rSack * 0.99, L.sackH * 0.46],
        [L.rSack * 0.80, L.sackH * 0.62],
        [L.rNeck * 1.02, L.sackH * 0.74],
        [L.rNeck * 1.38, L.sackH * 0.88],
        [L.rNeck * 1.56, L.sackH * 0.98],
        [L.rNeck * 1.15, L.sackH * 1.0],
        [0, L.sackH * 0.92]
      ];
  const sackGeo = makeLatheProfile(sackProfile, 24, [1.06, 1.0, 0.92], 55);
  const sackMesh = markNamedPart(makeMesh('grain_sack_body', sackGeo, matBurlap));
  sackMesh.position.set(L.sackX, L.yBase, L.sackZ);
  animGroup.add(sackMesh);
  sackGeo.dispose();

  // Bottom corner "ears" + vertical stitched side seam welts
  const earGeo = makeSmoothBlob(0.088 * sackFullness * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 11
  });
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`sack_corner_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBurlap);
    ear.position.set(L.sackX + sgn * L.rSack * 0.88, L.yBase + 0.068 * S, L.sackZ + 0.015 * S);
    ear.rotation.z = -sgn * 0.35;
    animGroup.add(ear);

    const seamPts = [
      [L.sackX + sgn * L.rSack * 0.96, L.yBase + L.sackH * 0.08, L.sackZ],
      [L.sackX + sgn * L.rSack * 1.10, L.yBase + L.sackH * 0.28, L.sackZ],
      [L.sackX + sgn * L.rSack * 1.03, L.yBase + L.sackH * 0.48, L.sackZ],
      [L.sackX + sgn * L.rSack * 0.85, L.yBase + L.sackH * 0.65, L.sackZ],
      [L.sackX + sgn * L.rNeck * 1.04, L.neckY, L.sackZ]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.014 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], 12, 8);
    const seamMesh = makeMesh(`sack_side_seam_${sgn > 0 ? 'l' : 'r'}`, seamGeo, matPatch);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }
  earGeo.dispose();

  // Back-3/4 sewn burlap patch + chunky stitch threads (asymmetric storytelling)
  const patchGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.022 * S, 0.008 * S, 2, 2.4);
  const patchMesh = markNamedPart(makeMesh('sack_back_patch', patchGeo, matPatch));
  patchMesh.position.set(L.sackX - L.rSack * 0.38, L.yBase + L.sackH * 0.40, L.sackZ - L.rSack * 0.82);
  patchMesh.rotation.set(0.16, -0.44, 0.12);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.028 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (const [si, sx, sy] of [[1, -0.055, 0.042], [2, 0.055, 0.042], [3, -0.055, -0.042], [4, 0.055, -0.042]]) {
    const st = makeMesh(`sack_patch_stitch_${si}`, stitchGeo, matRope);
    st.position.set(sx * S, sy * S, -0.010 * S);
    st.rotation.z = (si % 2 === 0 ? -0.45 : 0.45);
    patchMesh.add(st);
  }
  stitchGeo.dispose();

  // Front 512px Harvest Stencil Decal
  const matStencil = makeCanvasDecal('mat_sack_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(42, 42, w - 84, h - 84);

    // Stylized wheat emblem
    ctx2d.fillStyle = pal.stampInk;
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.58);
    ctx2d.lineTo(w * 0.5, h * 0.18);
    ctx2d.stroke();
    for (let k = 0; k < 4; k++) {
      const ky = h * (0.24 + k * 0.075);
      for (const sgn of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5 + sgn * 30, ky, 22, 10, sgn * -0.55, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    // Crisp farm stencil text with explicit maxWidth
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.74, w - 110);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('GRADE A · 50KG', w * 0.5, h * 0.86, w - 120);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, alphaTest: 0.25 });

  mountSurfaceDecal('sack_front_stencil', sackMesh, matStencil, [L.rSack * 1.15, L.sackH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.05 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Top Treatment: Tied Closed vs. Open Grain Mound + Carved Wooden Scoop
  if (!openTop) {
    // Plump pleated burlap frill puffs around crown
    const puffGeo = makeSmoothBlob(L.rNeck * 0.56, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.12, scaleY: 0.92, scaleZ: 0.90, seed: 19
    });
    for (let pi = 0; pi < 5; pi++) {
      const ang = (pi / 5) * Math.PI * 2 + 0.25;
      const puff = makeMesh(`sack_top_frill_${pi + 1}`, puffGeo, matBurlap);
      puff.position.set(
        L.sackX + Math.cos(ang) * L.rNeck * 0.86,
        L.yBase + L.sackH * 0.92,
        L.sackZ + Math.sin(ang) * L.rNeck * 0.76
      );
      puff.rotation.set(0.22 * Math.sin(ang), -ang, -0.22 * Math.cos(ang));
      animGroup.add(puff);
    }
    puffGeo.dispose();

    // 3-turn braided hemp rope collar
    const ropeRingGeo = new THREE.TorusGeometry(L.rNeck * 1.08, 0.020 * S, 10, 22);
    for (let ri = 0; ri < 3; ri++) {
      const ring = makeMesh(`sack_rope_coil_${ri + 1}`, ropeRingGeo, matRope);
      ring.rotation.x = Math.PI * 0.5 + (ri - 1) * 0.04;
      ring.scale.set(1.06, 0.92, 1.0);
      ring.position.set(L.sackX, L.neckY + (ri - 1) * 0.028 * S, L.sackZ);
      animGroup.add(ring);
    }
    ropeRingGeo.dispose();

    // Rope knot + twin dangling tails
    const knotGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.9, scaleZ: 1.0, seed: 5 });
    const knot = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
    knot.position.set(L.sackX + L.rNeck * 0.42, L.neckY, L.sackZ + L.rNeck * 0.94);
    animGroup.add(knot);
    knotGeo.dispose();

    for (const [ti, dx, dz, len] of [[1, -0.035, 0.045, 0.16], [2, 0.048, 0.038, 0.19]]) {
      const tailPts = [
        [L.sackX + L.rNeck * 0.42, L.neckY, L.sackZ + L.rNeck * 0.94],
        [L.sackX + L.rNeck * 0.42 + dx * S, L.neckY - len * 0.48 * S, L.sackZ + L.rNeck * 0.94 + dz * S],
        [L.sackX + L.rNeck * 0.42 + dx * 1.65 * S, L.neckY - len * S, L.sackZ + L.rNeck * 0.94 + dz * 1.2 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.017 * S, 0.015 * S, 0.019 * S], 10, 8);
      const tail = makeMesh(`sack_rope_tail_${ti}`, tailGeo, matRope);
      animGroup.add(tail);
      tailGeo.dispose();
    }

    // Hanging wooden harvest tag + brass grommet
    const tagCord = makeStrutBetween(
      'sack_tag_cord',
      [L.sackX + L.rNeck * 0.42, L.neckY, L.sackZ + L.rNeck * 0.94],
      [L.sackX + L.rNeck * 0.85, L.neckY - 0.095 * S, L.sackZ + L.rNeck * 0.98],
      0.007 * S, matRope, { parent: animGroup, embed: 0.01 * S }
    );
    void tagCord;
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.12 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const tagMesh = markNamedPart(makeMesh('sack_harvest_tag', tagGeo, matWood));
    tagMesh.position.set(L.sackX + L.rNeck * 0.92, L.neckY - 0.145 * S, L.sackZ + L.rNeck * 1.02);
    tagMesh.rotation.set(-0.18, 0.35, 0.14);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const grommet = makeMesh('sack_tag_grommet', new THREE.TorusGeometry(0.012 * S, 0.004 * S, 8, 12), matBrass);
    grommet.position.set(0, 0.042 * S, 0.008 * S);
    tagMesh.add(grommet);
  } else {
    // Rolled-down burlap collar cuff
    const cuffGeo = new THREE.TorusGeometry(L.rNeck * 0.98, 0.042 * S, 12, 24);
    const cuff = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matPatch));
    cuff.rotation.x = Math.PI * 0.5;
    cuff.scale.set(1.06, 0.92, 1.0);
    cuff.position.set(L.sackX, L.yBase + L.sackH * 0.82, L.sackZ);
    animGroup.add(cuff);
    cuffGeo.dispose();

    // Overflowing golden grain mound
    const grainMoundGeo = makeSmoothBlob(L.rNeck * 0.96, {
      wSeg: 16, hSeg: 12, amp: 0.08, freq: 3.4, scaleX: 1.04, scaleY: 0.56, scaleZ: 0.90, seed: 23
    });
    const grainMound = markNamedPart(makeMesh('sack_grain_mound', grainMoundGeo, matGrain));
    grainMound.position.set(L.sackX, L.yBase + L.sackH * 0.81, L.sackZ);
    animGroup.add(grainMound);
    grainMoundGeo.dispose();

    // Grain cluster pellets on mound
    const pelletGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.7, scaleZ: 1.0, seed: 31 });
    for (const [gi, gx, gy, gz] of [
      [1, -0.07, 0.055, 0.04], [2, 0.06, 0.062, -0.03], [3, -0.02, 0.072, -0.06],
      [4, 0.08, 0.048, 0.05], [5, -0.08, 0.045, -0.04]
    ]) {
      const pel = makeMesh(`grain_cluster_${gi}`, pelletGeo, matGrain);
      pel.position.set(L.sackX + gx * S, L.yBase + L.sackH * 0.82 + gy * S, L.sackZ + gz * S);
      pel.rotation.set(0.2 * gi, 0.8 * gi, 0.15 * gi);
      animGroup.add(pel);
    }
    pelletGeo.dispose();

    // Carved wooden grain scoop embedded into mound
    const scoopBowlGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0.008 * S],
      [0.066 * S, 0.065 * S],
      [0.062 * S, 0.155 * S],
      [0.048 * S, 0.165 * S],
      [0.046 * S, 0.028 * S],
      [0, 0.022 * S]
    ], 16, [1.0, 1.0, 0.88], 40);
    const scoopBowl = markNamedPart(makeMesh('grain_scoop_bowl', scoopBowlGeo, matWood));
    scoopBowl.position.set(L.sackX + 0.04 * S, L.yBase + L.sackH * 0.85, L.sackZ + 0.02 * S);
    scoopBowl.rotation.set(-0.42, 0.35, -0.68);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopFerrule = makeMesh('grain_scoop_ferrule', new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.032 * S, 10), matBrass);
    scoopFerrule.position.set(0, -0.012 * S, 0);
    scoopBowl.add(scoopFerrule);

    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.005 * S],
      [0.015 * S, 0.065 * S],
      [0.022 * S, 0.125 * S],
      [0.016 * S, 0.145 * S],
      [0, 0.150 * S]
    ], 12);
    const scoopHandle = makeMesh('grain_scoop_handle', handleGeo, matDarkWood);
    scoopHandle.rotation.z = Math.PI;
    scoopHandle.position.set(0, -0.015 * S, 0);
    scoopBowl.add(scoopHandle);
    handleGeo.dispose();
  }

  // 3. Secondary & Tertiary Diorama Storytelling (Pallet + Wheat Sheaf + Brass Barn Lantern)
  if (hasSideBundle) {
    // Chunky wooden floor pallet seated flat at y = 0
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.runnerH, L.palletD - 0.04 * S, 0.010 * S, 1, 2.6));
    for (const [ri, rx] of [[1, -L.palletW * 0.40], [2, 0], [3, L.palletW * 0.40]]) {
      const runner = makeMesh(`pallet_runner_${ri}`, runnerGeo, matDarkWood);
      runner.position.set(rx, L.runnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 5;
    const slatD = (L.palletD - 0.06 * S) / slatCount - 0.016 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, slatD, 0.007 * S, 1, 2.6));
    const nailGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.006 * S, 6);
    for (let si = 0; si < slatCount; si++) {
      const sz = -L.palletD * 0.5 + 0.03 * S + slatD * 0.5 + si * (slatD + 0.016 * S);
      const slat = makeMesh(`pallet_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(0, L.runnerH + L.slatH * 0.5, sz);
      slat.rotation.y = (rand() - 0.5) * 0.022;
      animGroup.add(slat);

      for (const sgn of [-1, 1]) {
        const nail = makeMesh(`pallet_nail_${si + 1}_${sgn > 0 ? 'l' : 'r'}`, nailGeo, matIron);
        nail.position.set(sgn * L.palletW * 0.40, L.slatH * 0.5 + 0.001 * S, 0);
        slat.add(nail);
      }
    }
    slatGeo.dispose();
    nailGeo.dispose();

    // Tied Wheat Sheaf Bundle at right-rear corner (+X, -Z), strictly inside pallet
    const sheafX = L.palletW * 0.5 - 0.16 * S;
    const sheafZ = -L.palletD * 0.5 + 0.16 * S;
    const wheatHeadGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.02 * S], [0.026 * S, 0.075 * S], [0.018 * S, 0.125 * S], [0, 0.15 * S]
    ], 10);
    for (let wi = 0; wi < 5; wi++) {
      const ang = (wi / 5) * Math.PI * 2 + 0.3;
      const spreadBot = 0.048 * S;
      const spreadTop = 0.072 * S;
      const stalkH = (0.48 + (wi % 2) * 0.05) * S;
      const stalkPts = [
        [sheafX + Math.cos(ang) * spreadBot, L.palletH - 0.004 * S, sheafZ + Math.sin(ang) * spreadBot],
        [sheafX + Math.cos(ang) * 0.018 * S, L.palletH + stalkH * 0.46, sheafZ + Math.sin(ang) * 0.018 * S],
        [sheafX + Math.cos(ang) * spreadTop, L.palletH + stalkH, sheafZ + Math.sin(ang) * spreadTop]
      ];
      const stalkGeo = makeTaperedTube(stalkPts, [0.013 * S, 0.011 * S, 0.009 * S], 10, 6);
      const stalk = makeMesh(`wheat_stalk_${wi + 1}`, stalkGeo, matGrain);
      animGroup.add(stalk);
      stalkGeo.dispose();

      const head = makeMesh(`wheat_head_${wi + 1}`, wheatHeadGeo, matGrain);
      head.position.set(stalkPts[2][0], stalkPts[2][1] - 0.01 * S, stalkPts[2][2]);
      head.rotation.set(Math.sin(ang) * 0.32, 0, -Math.cos(ang) * 0.32);
      animGroup.add(head);
    }
    wheatHeadGeo.dispose();

    const tieBand = markNamedPart(makeMesh('wheat_sheaf_band', new THREE.TorusGeometry(0.036 * S, 0.014 * S, 8, 16), matCloth));
    tieBand.rotation.x = Math.PI * 0.5;
    tieBand.position.set(sheafX, L.palletH + 0.22 * S, sheafZ);
    animGroup.add(tieBand);

    // Cozy Brass Barn Lantern at front-right corner (+X, +Z), clear of sack & pallet edges
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern, 0], [L.rLantern * 0.94, 0.032 * S], [L.rLantern * 0.72, 0.052 * S], [0, 0.052 * S]
    ], 16);
    const lanBase = markNamedPart(makeMesh('barn_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(L.lanX, L.palletH - 0.004 * S, L.lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlobeGeo = makeLatheProfile([
      [0, 0.048 * S], [L.rLantern * 0.56, 0.050 * S], [L.rLantern * 0.70, 0.115 * S],
      [L.rLantern * 0.58, 0.175 * S], [0, 0.178 * S]
    ], 16);
    const lanGlobe = markNamedPart(makeMesh('barn_lantern_globe', lanGlobeGeo, matLanternGlow, false));
    lanGlobe.position.set(L.lanX, L.palletH - 0.004 * S, L.lanZ);
    animGroup.add(lanGlobe);
    lanGlobeGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0.172 * S], [L.rLantern * 0.96, 0.174 * S], [L.rLantern * 0.62, 0.215 * S],
      [L.rLantern * 0.34, 0.245 * S], [0, 0.252 * S]
    ], 16);
    const lanCap = makeMesh('barn_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(L.lanX, L.palletH - 0.004 * S, L.lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const a = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rCage = L.rLantern * 0.78;
      makeStrutBetween(
        `barn_lantern_guard_${gi + 1}`,
        [L.lanX + Math.cos(a) * rCage, L.palletH + 0.036 * S, L.lanZ + Math.sin(a) * rCage],
        [L.lanX + Math.cos(a) * rCage, L.palletH + 0.178 * S, L.lanZ + Math.sin(a) * rCage],
        0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S }
      );
    }

    const lanHandle = makeMesh('barn_lantern_handle', new THREE.TorusGeometry(0.036 * S, 0.006 * S, 8, 16), matIron);
    lanHandle.position.set(L.lanX, L.palletH + 0.268 * S, L.lanZ);
    lanHandle.rotation.y = 0.4;
    animGroup.add(lanHandle);

    // Small spilled grain mound near front-left pallet corner
    const spillGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.10, seed: 41 });
    const spill = makeMesh('pallet_spilled_grain', spillGeo, matGrain);
    spill.position.set(-L.palletW * 0.34, L.palletH + 0.014 * S, L.palletD * 0.34);
    animGroup.add(spill);
    spillGeo.dispose();
  } else {
    // Compact base accents: spilled grain puddle + localized brass harvest charm
    const spillGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.32, scaleZ: 1.05, seed: 47 });
    const spill = makeMesh('floor_spilled_grain', spillGeo, matGrain);
    spill.position.set(-L.rSack * 0.85, 0.024 * S, L.rSack * 0.72);
    animGroup.add(spill);
    spillGeo.dispose();

    const charmGeo = new THREE.OctahedronGeometry(0.022 * S, 0);
    const charm = markNamedPart(makeMesh('sack_harvest_charm', charmGeo, matLanternGlow, false));
    charm.position.set(L.sackX - L.rNeck * 0.45, L.neckY - 0.03 * S, L.sackZ + L.rNeck * 1.04);
    animGroup.add(charm);
    charmGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.sackX, L.yBase + L.sackH, L.sackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.yBase, hasSideBundle ? L.palletD * 0.5 : L.rSack * 1.05], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_farm_grain_sack',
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