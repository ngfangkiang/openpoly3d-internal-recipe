// Asset: farm_sack | Pack: farm | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi burlap grain sack with cinch rope, harvest stencil, optional companion sack, pallet, and brass lantern.

export const meta = {
  id: 'farm_sack',
  name: 'Farm Grain Sack',
  pack: 'farm',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'farm_prop', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['farm', 'sack', 'grain', 'burlap', 'harvest', 'agriculture', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top gathered crown of main grain sack for stacking small farm props or birds',
    front_entry: 'Front ground approach anchor for harvest baskets, scoops, or scatter props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'mill_flour', 'coffee_roast']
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
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    hasCompanionSack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodenPallet: {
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
      label: 'Harvest Wheat Sack',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.0, hasCompanionSack: true, hasWoodenPallet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Flour Sack',
      values: { colorway: 'mill_flour', accentColor: '', sackFullness: 0.82, hasCompanionSack: false, hasWoodenPallet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Abundant Barn Stack',
      values: { colorway: 'coffee_roast', accentColor: '', sackFullness: 1.20, hasCompanionSack: true, hasWoodenPallet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Lantern Sack',
      values: { colorway: 'golden_wheat', accentColor: '#FF9E2C', sackFullness: 1.04, hasCompanionSack: true, hasWoodenPallet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Roastery Solo Pallet',
      values: { colorway: 'coffee_roast', accentColor: '#D9534F', sackFullness: 1.12, hasCompanionSack: false, hasWoodenPallet: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_wooden_wheelbarrow',
    'farm_hay_bale_stack',
    'farm_harvest_crate',
    'farm_scarecrow_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'mill_flour', 'coffee_roast'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.78, 1.22, 1.0);
  const hasCompanionSack = options.hasCompanionSack !== undefined ? Boolean(options.hasCompanionSack) : true;
  const hasWoodenPallet = options.hasWoodenPallet !== undefined ? Boolean(options.hasWoodenPallet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, hasCompanionSack, hasWoodenPallet, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    golden_wheat: {
      burlap: '#C9A46E', patch: '#B08952', rope: '#8C6239', wood: '#9C6B3F',
      grain: '#E8BC4B', brass: '#D4A24C', stamp: '#5A3820', glow: '#FF9E2C', label: 'WHEAT'
    },
    mill_flour: {
      burlap: '#E6DCC8', patch: '#CFC0A6', rope: '#9E774C', wood: '#8F623A',
      grain: '#F5E9CE', brass: '#C99B48', stamp: '#3B5B78', glow: '#FFBE42', label: 'FLOUR'
    },
    coffee_roast: {
      burlap: '#A88256', patch: '#87633C', rope: '#6E4A2A', wood: '#6E4726',
      grain: '#5C3A21', brass: '#D9A54A', stamp: '#8E2F2B', glow: '#FF8C2B', label: 'ROAST'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBelly = 0.27 * sackFullness * S;
  const rNeck = 0.115 * sackFullness * S;
  const rCrown = 0.165 * sackFullness * S;
  const sackH = 0.78 * (0.90 + 0.10 * sackFullness) * S;
  const neckY = sackH * 0.76;
  const rRope = 0.020 * S;
  const rCompBelly = 0.185 * sackFullness * S;
  const compH = 0.52 * S;
  const rLantern = 0.068 * S;
  const lanternH = 0.21 * S;
  const palletH = hasWoodenPallet ? 0.095 * S : 0;
  const baseY = hasWoodenPallet ? palletH - 0.008 * S : 0;
  const mainX = hasCompanionSack ? 0.11 * S : 0;
  const compX = mainX - (rBelly * 1.05 + rCompBelly * 0.80);
  const compZ = 0.06 * S;
  const lanternX = mainX + rBelly * 0.94 + rLantern + 0.035 * S;
  const lanternZ = rBelly * 0.58;
  const palletW = Math.max(
    rBelly * 2.55 + 0.28 * S,
    (lanternX + rLantern + 0.09 * S) - (hasCompanionSack ? compX - rCompBelly - 0.09 * S : -(rBelly * 1.08 + 0.10 * S))
  );
  const palletCenterX = hasCompanionSack
    ? ((lanternX + rLantern + 0.07 * S) + (compX - rCompBelly - 0.07 * S)) * 0.5
    : (lanternX + rLantern - rBelly * 1.06) * 0.5;
  const palletD = Math.max(rBelly * 2.15 + 0.22 * S, (lanternZ + rLantern + 0.10 * S) * 2.0);

  const L = strictLayout({
    S, rBelly, rNeck, rCrown, sackH, neckY, rRope,
    rCompBelly, compH, rLantern, lanternH,
    palletH, baseY, mainX, compX, compZ,
    lanternX, lanternZ, palletW, palletCenterX, palletD
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matGrain = makeMat('mat_grain_gold', 'primary_surface', {
    color: pal.grain, roughness: 0.62, metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_grain_gold) matByName.mat_grain_gold.color.set(p.grain);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  if (hasWoodenPallet) {
    const runnerH = 0.056 * S;
    const slatH = L.palletH - runnerH;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, runnerH, L.palletD - 0.04 * S, 0.012 * S, 2, 2.45));
    for (const [ri, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
      const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWood);
      runner.position.set(L.palletCenterX + rx, runnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 5;
    const slatD = (L.palletD - 0.08 * S) / slatCount - 0.018 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, slatH, slatD, 0.010 * S, 2, 2.45));
    const nailGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
    for (let si = 0; si < slatCount; si++) {
      const t = slatCount > 1 ? si / (slatCount - 1) - 0.5 : 0;
      const sz = t * (L.palletD - slatD - 0.04 * S);
      const slat = makeMesh(`pallet_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(L.palletCenterX, runnerH + slatH * 0.5, sz);
      slat.rotation.y = (rand() - 0.5) * 0.025;
      animGroup.add(slat);

      if (si === 0 || si === slatCount - 1) {
        for (const [ni, nx] of [-L.palletW * 0.42, L.palletW * 0.42].entries()) {
          const nail = makeMesh(`pallet_nail_${si + 1}_${ni + 1}`, nailGeo, matBrass);
          nail.position.set(L.palletCenterX + nx, L.palletH + 0.002 * S, sz);
          animGroup.add(nail);
        }
      }
    }
    slatGeo.dispose();
    nailGeo.dispose();
  }

  const mainProfile = [
    [0, 0],
    [L.rBelly * 0.72, 0],
    [L.rBelly * 0.94, L.sackH * 0.08],
    [L.rBelly * 1.04, L.sackH * 0.24],
    [L.rBelly * 1.00, L.sackH * 0.44],
    [L.rBelly * 0.84, L.sackH * 0.62],
    [L.rNeck * 1.04, L.neckY - 0.02 * S],
    [L.rNeck * 0.95, L.neckY + 0.015 * S],
    [L.rCrown * 0.96, L.sackH * 0.90],
    [L.rCrown * 1.02, L.sackH * 0.96],
    [L.rCrown * 0.76, L.sackH * 0.98],
    [L.rNeck * 0.52, L.sackH * 0.88],
    [0, L.sackH * 0.85]
  ];
  const mainSackGeo = makeLatheProfile(mainProfile, 22, [1.06, 1.0, 0.88]);
  const mainSackMesh = markNamedPart(makeMesh('sack_main_body', mainSackGeo, matBurlap));
  mainSackMesh.position.set(L.mainX, L.baseY, 0);
  animGroup.add(mainSackMesh);
  mainSackGeo.dispose();

  const earGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.92, seed: 11 });
  for (const [ei, sx] of [-1, 1].entries()) {
    const ear = makeMesh(`sack_ear_${ei === 0 ? 'r' : 'l'}`, earGeo, matBurlap);
    ear.position.set(L.mainX + sx * L.rBelly * 0.92, L.baseY + 0.065 * S, 0.02 * S * sx);
    ear.rotation.z = sx * 0.32;
    animGroup.add(ear);
  }
  earGeo.dispose();

  const ruffleGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 1.35, scaleZ: 0.65, seed: 19 });
  for (let ri = 0; ri < 5; ri++) {
    const ang = (ri / 5) * Math.PI * 2 + 0.25;
    const ruf = makeMesh(`sack_ruffle_${ri + 1}`, ruffleGeo, matBurlap);
    ruf.position.set(
      L.mainX + Math.cos(ang) * L.rCrown * 0.74,
      L.baseY + L.sackH * 0.90,
      Math.sin(ang) * L.rCrown * 0.62
    );
    ruf.rotation.set(Math.sin(ang) * 0.26, -ang + Math.PI * 0.5, Math.cos(ang) * 0.22);
    animGroup.add(ruf);
  }
  ruffleGeo.dispose();

  for (const sx of [-1, 1]) {
    const seamPts = [
      [L.mainX + sx * L.rBelly * 0.98, L.baseY + L.sackH * 0.09, 0],
      [L.mainX + sx * L.rBelly * 1.10, L.baseY + L.sackH * 0.27, 0],
      [L.mainX + sx * L.rBelly * 1.04, L.baseY + L.sackH * 0.48, 0],
      [L.mainX + sx * L.rBelly * 0.87, L.baseY + L.sackH * 0.64, 0],
      [L.mainX + sx * L.rNeck * 1.06, L.baseY + L.neckY, 0]
    ];
    const seamMesh = makeMesh(`sack_seam_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(seamPts, 0.011 * S, 12, 6), matPatch);
    animGroup.add(seamMesh);
  }

  for (const [ci, dy] of [-0.016 * S, 0.016 * S].entries()) {
    const ropePts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      ropePts.push([
        L.mainX + Math.cos(a) * (L.rNeck * 1.08 + L.rRope * 0.35),
        L.baseY + L.neckY + dy + Math.sin(a * 3) * 0.004 * S,
        Math.sin(a) * (L.rNeck * 0.92 + L.rRope * 0.35)
      ]);
    }
    const ropeRing = markNamedPart(makeMesh(`sack_rope_collar_${ci + 1}`, makeTaperedTube(ropePts, L.rRope, 20, 8, { closed: true }), matRope));
    animGroup.add(ropeRing);
  }

  const knotX = L.mainX + L.rNeck * 0.48;
  const knotY = L.baseY + L.neckY;
  const knotZ = L.rNeck * 0.96 + L.rRope * 0.45;
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.95, seed: 5 }), matRope));
  knotMesh.position.set(knotX, knotY, knotZ);
  animGroup.add(knotMesh);

  const tail1 = makeMesh('sack_rope_tail_1', makeTaperedTube([
    [knotX, knotY, knotZ],
    [knotX + 0.045 * S, knotY - 0.065 * S, knotZ + 0.045 * S],
    [knotX + 0.068 * S, knotY - 0.145 * S, knotZ + 0.065 * S]
  ], [0.016 * S, 0.014 * S, 0.011 * S], 10, 7), matRope);
  const tail2 = makeMesh('sack_rope_tail_2', makeTaperedTube([
    [knotX, knotY, knotZ],
    [knotX - 0.032 * S, knotY - 0.075 * S, knotZ + 0.055 * S],
    [knotX - 0.048 * S, knotY - 0.165 * S, knotZ + 0.078 * S]
  ], [0.016 * S, 0.014 * S, 0.011 * S], 10, 7), matRope);
  animGroup.add(tail1, tail2);

  const tagMesh = markNamedPart(makeMesh('sack_shipping_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.112 * S, 0.012 * S, 0.005 * S, 1, 2.6)), matWood));
  tagMesh.position.set(knotX + 0.025 * S, knotY - 0.105 * S, knotZ + 0.072 * S);
  tagMesh.rotation.set(-0.22, 0.36, -0.14);
  animGroup.add(tagMesh);
  const tagGrommet = makeMesh('sack_tag_grommet', new THREE.TorusGeometry(0.012 * S, 0.004 * S, 6, 12), matBrass);
  tagGrommet.position.set(knotX + 0.018 * S, knotY - 0.060 * S, knotZ + 0.066 * S);
  tagGrommet.rotation.set(-0.22, 0.36, 0);
  animGroup.add(tagGrommet);

  const patchW = 0.155 * S;
  const patchH = 0.135 * S;
  const backPatch = markNamedPart(makeMesh('sack_back_patch', makeCurvedPatch(patchW, patchH, 0.010 * S, 1.8 / S, 0.9 / S, { segX: 8, segY: 8 }), matPatch));
  backPatch.position.set(L.mainX - 0.075 * S, L.baseY + L.sackH * 0.38, -(L.rBelly * 0.87 + 0.006 * S));
  backPatch.rotation.set(0.08, Math.PI - 0.24, 0.12);
  animGroup.add(backPatch);

  const stitchGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  for (const [si, sx, sy] of [[1, -0.055, 0.048], [2, 0.055, 0.048], [3, -0.055, -0.048], [4, 0.055, -0.048]]) {
    const st = makeMesh(`sack_patch_stitch_${si}`, stitchGeo, matRope);
    st.position.set(sx * S, sy * S, 0.008 * S);
    st.rotation.z = (si % 2 === 0 ? 1 : -1) * 0.55;
    backPatch.add(st);
  }
  stitchGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_farm_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stamp;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.stamp;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.38, 22, 54, 0, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.41, h * 0.43, 16, 40, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.59, h * 0.43, 16, 40, 0.45, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.68, w * 0.58);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('sack_front_stencil', mainSackMesh, matStencilDecal, [L.rBelly * 1.12, L.rBelly * 1.12], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    offsetUV: [0, -0.06 * S],
    parent: animGroup
  });

  const grainTop = makeMesh('sack_crown_grain', makeSmoothBlob(L.rNeck * 0.65, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.1, scaleY: 0.55, scaleZ: 0.95, seed: 29 }), matGrain);
  grainTop.position.set(L.mainX, L.baseY + L.sackH * 0.87, 0);
  animGroup.add(grainTop);

  if (hasCompanionSack) {
    const compProfile = [
      [0, 0],
      [L.rCompBelly * 0.75, 0],
      [L.rCompBelly * 1.02, L.compH * 0.25],
      [L.rCompBelly * 0.96, L.compH * 0.52],
      [L.rCompBelly * 0.56, L.compH * 0.78],
      [L.rCompBelly * 0.74, L.compH * 0.94],
      [L.rCompBelly * 0.45, L.compH * 0.96],
      [0, L.compH * 0.86]
    ];
    const tiltZ = -0.14;
    const compLiftY = L.rCompBelly * Math.sin(Math.abs(tiltZ));
    const compGeo = makeLatheProfile(compProfile, 18, [1.04, 1.0, 0.90]);
    const compMesh = markNamedPart(makeMesh('sack_companion_body', compGeo, matPatch));
    compMesh.position.set(L.compX, L.baseY + compLiftY, L.compZ);
    compMesh.rotation.set(0.05, 0.35, tiltZ);
    animGroup.add(compMesh);
    compGeo.dispose();

    const compRopePts = [];
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      compRopePts.push([
        Math.cos(a) * (L.rCompBelly * 0.60),
        L.compH * 0.78,
        Math.sin(a) * (L.rCompBelly * 0.54)
      ]);
    }
    const compRope = makeMesh('sack_companion_rope', makeTaperedTube(compRopePts, 0.015 * S, 16, 7, { closed: true }), matRope);
    compMesh.add(compRope);

    const scoopHead = markNamedPart(makeMesh('grain_scoop_head', makeRoundedBox(0.085 * S, 0.11 * S, 0.068 * S, 0.018 * S, 2, 2.35, 0.84), matWood));
    scoopHead.position.set(L.compX + 0.02 * S, L.baseY + L.compH * 0.84, L.compZ + 0.02 * S);
    scoopHead.rotation.set(0.35, 0.4, -0.35);
    animGroup.add(scoopHead);
    makeStrutBetween(
      'grain_scoop_handle',
      [L.compX + 0.02 * S, L.baseY + L.compH * 0.86, L.compZ + 0.02 * S],
      [L.compX - 0.06 * S, L.baseY + L.compH * 1.14, L.compZ + 0.08 * S],
      [0.015 * S, 0.012 * S],
      matWood,
      { parent: animGroup, embed: 0.015 * S }
    );

    const wheatHeadGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.72, scaleY: 2.35, scaleZ: 0.72, seed: 37 });
    for (const [wi, dx, dz, leanX] of [[1, -0.05, 0.04, -0.18], [2, 0.01, 0.06, -0.06], [3, 0.06, 0.03, 0.14]]) {
      const stalkTop = [L.mainX + dx * S + leanX * 0.22 * S, L.baseY + L.sackH * 1.09, dz * S + 0.04 * S];
      makeStrutBetween(
        `wheat_stalk_${wi}`,
        [L.mainX + dx * 0.4 * S, L.baseY + L.sackH * 0.80, dz * 0.4 * S],
        stalkTop,
        0.007 * S,
        matGrain,
        { parent: animGroup, embed: 0.015 * S }
      );
      const earHead = makeMesh(`wheat_ear_${wi}`, wheatHeadGeo, matGrain);
      earHead.position.set(stalkTop[0], stalkTop[1] + 0.025 * S, stalkTop[2]);
      earHead.rotation.z = -leanX * 1.1;
      animGroup.add(earHead);
    }
    wheatHeadGeo.dispose();

    const spillMesh = makeMesh('grain_spill_mound', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.28, scaleZ: 1.05, seed: 41 }), matGrain);
    spillMesh.position.set(L.compX + 0.13 * S, L.baseY + 0.018 * S, L.compZ + L.rCompBelly * 0.88);
    animGroup.add(spillMesh);
  }

  const lanternBaseY = hasWoodenPallet ? L.palletH : 0;
  const lanternBase = markNamedPart(makeMesh('farm_lantern_base', makeLatheProfile([
    [0, 0], [L.rLantern, 0], [L.rLantern * 0.96, 0.028 * S], [L.rLantern * 0.76, 0.042 * S], [0, 0.042 * S]
  ], 16), matBrass));
  lanternBase.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lanternBase);

  const lanternGlass = makeMesh('farm_lantern_glass', makeLatheProfile([
    [L.rLantern * 0.62, 0.036 * S], [L.rLantern * 0.74, 0.095 * S], [L.rLantern * 0.62, 0.155 * S]
  ], 14), matGlass, false);
  lanternGlass.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lanternGlass);

  const lanternCore = makeMesh('farm_lantern_core', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3 }), matGlow, false);
  lanternCore.position.set(L.lanternX, lanternBaseY + 0.095 * S, L.lanternZ);
  animGroup.add(lanternCore);

  const lanternCap = makeMesh('farm_lantern_cap', makeLatheProfile([
    [0, 0.148 * S], [L.rLantern * 0.88, 0.148 * S], [L.rLantern * 0.94, 0.164 * S],
    [L.rLantern * 0.42, 0.195 * S], [L.rLantern * 0.22, L.lanternH], [0, L.lanternH]
  ], 16), matBrass);
  lanternCap.position.set(L.lanternX, lanternBaseY, L.lanternZ);
  animGroup.add(lanternCap);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `farm_lantern_guard_${sx > 0 ? 'l' : 'r'}`,
      [L.lanternX + sx * L.rLantern * 0.78, lanternBaseY + 0.032 * S, L.lanternZ],
      [L.lanternX + sx * L.rLantern * 0.78, lanternBaseY + 0.156 * S, L.lanternZ],
      0.006 * S,
      matBrass,
      { parent: animGroup, embed: 0.008 * S }
    );
  }
  const lanternBail = makeMesh('farm_lantern_bail', new THREE.TorusGeometry(L.rLantern * 0.45, 0.006 * S, 6, 14, Math.PI), matBrass);
  lanternBail.position.set(L.lanternX, lanternBaseY + L.lanternH - 0.005 * S, L.lanternZ);
  animGroup.add(lanternBail);

  addSocket('top_stack', animGroup, [L.mainX, L.baseY + L.sackH * 0.92, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [L.mainX, lanternBaseY, (hasWoodenPallet ? L.palletD * 0.5 : L.rBelly * 0.88) + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_farm_sack_body',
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