// Asset: swirl_candy_tree | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-chibi twisted peppermint trunk, helical frosting tiers, and glowing sugar-star ornaments.
// Static diorama with 3 analytical colliders, 512px swirl lollipop decals, and day/night glow.

export const meta = {
    id: 'swirl_candy_tree',
    name: 'Swirl Candy Tree',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_hero', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'candy', 'swirl', 'lollipop', 'fairytale', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_mint', options: ['strawberry_mint', 'berry_lemon', 'caramel_matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCandyOrnaments: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Mint Swirl', values: { colorway: 'strawberry_mint', accentColor: '', trunkHeight: 2.6, canopyTiers: 3, hasCandyOrnaments: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Gumdrop Sapling', values: { colorway: 'strawberry_mint', accentColor: '', trunkHeight: 2.0, canopyTiers: 2, hasCandyOrnaments: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Berry Spire', values: { colorway: 'berry_lemon', accentColor: '', trunkHeight: 3.4, canopyTiers: 4, hasCandyOrnaments: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sugar Star Lantern Night', values: { colorway: 'berry_lemon', accentColor: '#FF3B6B', trunkHeight: 2.8, canopyTiers: 3, hasCandyOrnaments: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Caramel Matcha Cone', values: { colorway: 'caramel_matcha', accentColor: '#FF9E2C', trunkHeight: 2.4, canopyTiers: 4, hasCandyOrnaments: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gingerbread_candy_cottage', 'peppermint_lamp_post', 'gumdrop_stepping_stones', 'lollipop_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_mint', 'berry_lemon', 'caramel_matcha'], 'strawberry_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.0, 3.4, 2.6);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasCandyOrnaments = options.hasCandyOrnaments !== undefined ? Boolean(options.hasCandyOrnaments) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasCandyOrnaments, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_mint: {
            wafer: '#C99762',
            turf: '#A8E6CF',
            trunkCream: '#FFF6E8',
            stripe: '#E84A7F',
            canopyPrimary: '#FF9BB8',
            canopySecondary: '#7CE0C3',
            glaze: '#FF5C8D',
            brass: '#E2B455',
            glow: '#FFE066'
        },
        berry_lemon: {
            wafer: '#B8845A',
            turf: '#D9C2F0',
            trunkCream: '#FFF9EC',
            stripe: '#7B4AE2',
            canopyPrimary: '#A57CFF',
            canopySecondary: '#FFE373',
            glaze: '#FF4D88',
            brass: '#E0B85A',
            glow: '#FF70A6'
        },
        caramel_matcha: {
            wafer: '#9C6B3F',
            turf: '#B9DC92',
            trunkCream: '#F7E7CE',
            stripe: '#D46B2E',
            canopyPrimary: '#7AC47F',
            canopySecondary: '#F3C677',
            glaze: '#E6533C',
            brass: '#D4A24C',
            glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const trunkH = trunkHeight * S;
    const plinthH = 0.28 * S;
    const tierStepH = 0.68 * S;
    const canopyBaseY = plinthH + trunkH - 0.14 * S;
    const crownTopY = canopyBaseY + canopyTiers * tierStepH + 0.56 * S;

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH,
        rTurf: 1.34 * S,
        turfH: 0.12 * S,
        trunkH,
        rTrunkBase: 0.44 * S,
        rTrunkMid: 0.27 * S,
        rTrunkTop: 0.21 * S,
        canopyBaseY,
        tierStepH,
        rCanopyBase: 1.18 * S,
        crownTopY,
        canopyTiers,
        rLollipop: 0.34 * S
    });

    const matWafer = makeMat('mat_candy_wafer', 'stone_mineral', { color: pal.wafer, roughness: 0.88, metalness: 0.02, microKind: 'cork' });
    const matTurf = makeMat('mat_candy_turf', 'primary_surface', { color: pal.turf, roughness: 0.82, metalness: 0.02 });
    const matTrunkCream = makeMat('mat_candy_trunk_cream', 'wood_natural', { color: pal.trunkCream, roughness: 0.44, metalness: 0.04 });
    const matStripe = makeMat('mat_candy_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.24, metalness: 0.08 });
    const matCanopyA = makeMat('mat_candy_canopy_primary', 'primary_surface', { color: pal.canopyPrimary, roughness: 0.46, metalness: 0.03 });
    const matCanopyB = makeMat('mat_candy_canopy_secondary', 'cloth_accent', { color: pal.canopySecondary, roughness: 0.48, metalness: 0.03 });
    const matGlaze = makeMat('mat_candy_glaze', 'secondary_trim', { color: pal.glaze, roughness: 0.14, metalness: 0.12 });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_candy_sugar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_turf) matByName.mat_candy_turf.color.set(p.turf);
        if (matByName.mat_candy_trunk_cream) matByName.mat_candy_trunk_cream.color.set(p.trunkCream);
        if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
        if (matByName.mat_candy_canopy_primary) matByName.mat_candy_canopy_primary.color.set(p.canopyPrimary);
        if (matByName.mat_candy_canopy_secondary) matByName.mat_candy_canopy_secondary.color.set(p.canopySecondary);
        if (matByName.mat_candy_glaze) matByName.mat_candy_glaze.color.set(p.glaze);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
        if (matByName.mat_candy_sugar_glow) {
            matByName.mat_candy_sugar_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_sugar_glow, g, 0.24);
            setNightEmissive(matByName.mat_candy_sugar_glow, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('candy_plinth_group');
    animGroup.add(plinthGroup);

    const waferPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.22],
        [L.rPlinth * 0.97, L.plinthH * 0.78],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const waferBase = markNamedPart(makeMesh('candy_wafer_plinth', makeLatheProfile(waferPts, lodSeg(22, 14)), matWafer));
    plinthGroup.add(waferBase);

    const turfY0 = L.plinthH - 0.02 * S;
    const turfPts = [
        [0, turfY0],
        [L.rTurf * 0.96, turfY0],
        [L.rTurf, turfY0 + L.turfH * 0.42],
        [L.rTurf * 0.90, turfY0 + L.turfH],
        [L.rTurf * 0.55, turfY0 + L.turfH * 1.18],
        [0, turfY0 + L.turfH * 1.24]
    ];
    const turfCap = markNamedPart(makeMesh('candy_frosting_turf', makeLatheProfile(turfPts, lodSeg(22, 14)), matTurf));
    plinthGroup.add(turfCap);

    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.32;
        const dist = L.rTurf * (0.76 + (i % 2) * 0.08);
        const pebbleMat = i % 2 === 0 ? matGlaze : matCanopyB;
        const pebble = makeMesh(`candy_pebble_${i + 1}`, pebbleGeo, pebbleMat);
        pebble.position.set(Math.cos(ang) * dist, turfY0 + L.turfH * 0.88, Math.sin(ang) * dist);
        pebble.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        plinthGroup.add(pebble);
    }
    pebbleGeo.dispose();

    const trunkY0 = turfY0 + L.turfH * 0.55;
    const trunkY1 = L.plinthH + L.trunkH;
    const evalTrunkR = (y) => {
        const t = clamp((y - trunkY0) / Math.max(0.01, trunkY1 - trunkY0), 0, 1, 0);
        const flare = Math.pow(1 - t, 2.4) * (L.rTrunkBase - L.rTrunkMid);
        const taper = L.rTrunkMid + (L.rTrunkTop - L.rTrunkMid) * t;
        const swell = Math.sin(t * Math.PI) * 0.025 * S;
        return flare + taper + swell;
    };

    const trunkPts = [[0, trunkY0]];
    const trunkSteps = 12;
    for (let i = 0; i <= trunkSteps; i++) {
        const t = i / trunkSteps;
        const y = trunkY0 + t * (trunkY1 - trunkY0);
        trunkPts.push([evalTrunkR(y), y]);
    }
    trunkPts.push([0, trunkY1]);
    const trunkMesh = markNamedPart(makeMesh('candy_swirl_trunk', makeLatheProfile(trunkPts, lodSeg(20, 14)), matTrunkCream));
    animGroup.add(trunkMesh);

    const ribbonGeoA = wrapRibbonOnSurface(evalTrunkR, trunkY0 + 0.06 * S, trunkY1 - 0.06 * S, {
        turns: 2.15, samples: lodSeg(38, 24), thickness: 0.036 * S, width: 0.135 * S, embed: 0.014 * S, startDeg: 0, profile: 'strap'
    });
    const ribbonMeshA = markNamedPart(makeMesh('candy_trunk_stripe_a', ribbonGeoA, matStripe));
    animGroup.add(ribbonMeshA);

    const ribbonGeoB = wrapRibbonOnSurface(evalTrunkR, trunkY0 + 0.06 * S, trunkY1 - 0.06 * S, {
        turns: 2.15, samples: lodSeg(38, 24), thickness: 0.036 * S, width: 0.135 * S, embed: 0.014 * S, startDeg: 180, profile: 'strap'
    });
    const ribbonMeshB = markNamedPart(makeMesh('candy_trunk_stripe_b', ribbonGeoB, matStripe));
    animGroup.add(ribbonMeshB);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * (L.rTrunkBase * 0.48), trunkY0 + 0.52 * S, sa * (L.rTrunkBase * 0.48)],
            [ca * (L.rTrunkBase * 1.18), trunkY0 + 0.24 * S, sa * (L.rTrunkBase * 1.18)],
            [ca * (L.rTrunkBase * 1.64), trunkY0 + 0.05 * S, sa * (L.rTrunkBase * 1.64)],
            [ca * (L.rTrunkBase * 1.82), trunkY0 - 0.03 * S, sa * (L.rTrunkBase * 1.82)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.14 * S, 0.11 * S, 0.075 * S, 0.045 * S], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
        const rootMesh = makeMesh(`candy_root_${i + 1}`, rootGeo, i % 2 === 0 ? matTrunkCream : matStripe);
        animGroup.add(rootMesh);
    }

    const branchTips = [];
    const boughConfigs = [
        { ang: 0.55, yFrac: 0.72, reach: 0.88 * S, lift: 0.34 * S, r0: 0.11 * S },
        { ang: 2.65, yFrac: 0.78, reach: 0.82 * S, lift: 0.30 * S, r0: 0.10 * S },
        { ang: -1.45, yFrac: 0.68, reach: 0.76 * S, lift: 0.28 * S, r0: 0.095 * S }
    ];
    for (const [bi, bc] of boughConfigs.entries()) {
        const by = trunkY0 + (trunkY1 - trunkY0) * bc.yFrac;
        const ca = Math.cos(bc.ang), sa = Math.sin(bc.ang);
        const tipPos = [ca * bc.reach, by + bc.lift, sa * bc.reach];
        const bPts = [
            [ca * (L.rTrunkMid * 0.45), by - 0.04 * S, sa * (L.rTrunkMid * 0.45)],
            [ca * (bc.reach * 0.56), by + bc.lift * 0.36, sa * (bc.reach * 0.56)],
            tipPos
        ];
        const bGeo = makeTaperedTube(bPts, [bc.r0, bc.r0 * 0.76, bc.r0 * 0.52], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
        animGroup.add(makeMesh(`candy_bough_${bi + 1}`, bGeo, bi % 2 === 0 ? matTrunkCream : matStripe));
        branchTips.push({ pos: tipPos, ang: bc.ang });
    }

    const canopyGroup = makeGroup('candy_canopy_group');
    animGroup.add(canopyGroup);

    const sprinkleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.055 * S, 0.022 * S, 1, 2.3));
    let sprinkleIdx = 0;

    for (let t = 0; t < L.canopyTiers; t++) {
        const frac = t / Math.max(1, L.canopyTiers - 1);
        const tierY = L.canopyBaseY + t * L.tierStepH;
        const rTier = L.rCanopyBase * (1 - frac * 0.52);
        const tierMat = t % 2 === 0 ? matCanopyA : matCanopyB;
        const coilMat = t % 2 === 0 ? matTrunkCream : matStripe;

        const puffGeo = makeSmoothBlob(rTier, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.085, freq: 2.3,
            scaleX: 1.06, scaleY: 0.58, scaleZ: 1.04,
            seed: 31 + t * 17
        });
        const puff = markNamedPart(makeMesh(`candy_canopy_puff_${t + 1}`, puffGeo, tierMat));
        puff.position.set(0, tierY, 0);
        puff.rotation.y = t * 0.85;
        canopyGroup.add(puff);

        const coilPts = [];
        const coilRadii = [];
        const coilSamples = lodSeg(26, 18);
        const turns = 1.35;
        for (let k = 0; k <= coilSamples; k++) {
            const u = k / coilSamples;
            const ang = t * 1.4 + u * Math.PI * 2 * turns;
            const cr = rTier * (1.03 - u * 0.24);
            const cy = tierY - 0.18 * S * (1 - frac * 0.3) + u * (0.44 * S * (1 - frac * 0.25));
            coilPts.push([Math.cos(ang) * cr, cy, Math.sin(ang) * cr]);
            coilRadii.push((0.105 - u * 0.032) * S * (1 - frac * 0.25));
        }
        const coilGeo = makeTaperedTube(coilPts, coilRadii, lodSeg(26, 18), lodSeg(8, 6), { capEnds: true });
        canopyGroup.add(makeMesh(`candy_canopy_swirl_${t + 1}`, coilGeo, coilMat));

        const sprinkleCount = Math.max(3, 5 - t);
        for (let sp = 0; sp < sprinkleCount; sp++) {
            sprinkleIdx++;
            const sa = (sp / sprinkleCount) * Math.PI * 2 + t * 0.9;
            const sr = rTier * 0.95;
            const spMat = sprinkleIdx % 3 === 0 ? matGlaze : (sprinkleIdx % 3 === 1 ? matGlow : matCanopyB);
            const spMesh = makeMesh(`candy_sprinkle_${sprinkleIdx}`, sprinkleGeo, spMat);
            spMesh.position.set(Math.cos(sa) * sr, tierY + 0.06 * S + (sp % 2) * 0.08 * S, Math.sin(sa) * sr);
            spMesh.rotation.set(0.55 + (rand() - 0.5) * 0.3, sa, 0.45 + (rand() - 0.5) * 0.3);
            canopyGroup.add(spMesh);
        }
    }
    sprinkleGeo.dispose();

    const peakBaseY = L.canopyBaseY + (L.canopyTiers - 1) * L.tierStepH + 0.22 * S;
    const peakPts = [];
    const peakRadii = [];
    for (let k = 0; k <= 16; k++) {
        const u = k / 16;
        const ang = u * Math.PI * 3.2;
        const pr = (1 - u) * 0.34 * S;
        const py = peakBaseY + u * 0.62 * S;
        peakPts.push([Math.cos(ang) * pr, py, Math.sin(ang) * pr]);
        peakRadii.push((0.14 * (1 - u * 0.65)) * S);
    }
    const peakMesh = markNamedPart(makeMesh('candy_softserve_peak', makeTaperedTube(peakPts, peakRadii, lodSeg(20, 14), lodSeg(8, 6), { capEnds: true }), matTrunkCream));
    canopyGroup.add(peakMesh);

    const cherryPts = [
        [0, 0],
        [0.14 * S, 0.04 * S],
        [0.21 * S, 0.16 * S],
        [0.18 * S, 0.30 * S],
        [0.08 * S, 0.36 * S],
        [0, 0.34 * S]
    ];
    const cherryFinial = markNamedPart(makeMesh('candy_cherry_finial', makeLatheProfile(cherryPts, lodSeg(16, 10)), matGlaze));
    cherryFinial.position.set(0, peakBaseY + 0.54 * S, 0);
    canopyGroup.add(cherryFinial);

    const subPuffGeo = makeSmoothBlob(0.36 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.1, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.05, seed: 73 });
    for (let bi = 0; bi < branchTips.length; bi++) {
        const tip = branchTips[bi];
        const subPuff = makeMesh(`candy_bough_puff_${bi + 1}`, subPuffGeo, bi % 2 === 0 ? matCanopyB : matCanopyA);
        subPuff.position.set(tip.pos[0], tip.pos[1] + 0.10 * S, tip.pos[2]);
        canopyGroup.add(subPuff);
    }
    subPuffGeo.dispose();

    const emblemDecalMat = makeCanvasDecal('mat_candy_swirl_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trunkCream;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = w * 0.075;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let i = 0; i <= 140; i++) {
            const u = i / 140;
            const a = u * Math.PI * 6.5;
            const r = u * w * 0.43;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.canopySecondary;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.18, metalness: 0.08, clipCircle: true });

    if (hasCandyOrnaments) {
        const lolliX = -0.82 * S, lolliZ = 0.62 * S;
        const lolliBaseY = turfY0 + L.turfH * 0.72;
        const lolliTopY = lolliBaseY + 1.18 * S;
        const stickPts = [
            [lolliX, lolliBaseY - 0.04 * S, lolliZ],
            [lolliX - 0.06 * S, lolliBaseY + 0.58 * S, lolliZ + 0.04 * S],
            [lolliX - 0.02 * S, lolliTopY, lolliZ + 0.06 * S]
        ];
        animGroup.add(makeMesh('candy_lollipop_stick', makeTaperedTube(stickPts, [0.055 * S, 0.046 * S, 0.042 * S], lodSeg(10, 8), lodSeg(8, 6), { capEnds: true }), matTrunkCream));

        const discThick = 0.12 * S;
        const discPts = [
            [0, -discThick * 0.5],
            [L.rLollipop * 0.88, -discThick * 0.5],
            [L.rLollipop, -discThick * 0.24],
            [L.rLollipop, discThick * 0.24],
            [L.rLollipop * 0.88, discThick * 0.5],
            [0, discThick * 0.5]
        ];
        const lolliDisc = markNamedPart(makeMesh('candy_lollipop_disc', makeLatheProfile(discPts, lodSeg(22, 14)), matStripe));
        lolliDisc.position.set(lolliX - 0.02 * S, lolliTopY + L.rLollipop * 0.82, lolliZ + 0.06 * S);
        lolliDisc.rotation.set(Math.PI * 0.5, 0, -0.26);
        animGroup.add(lolliDisc);

        const decalDiam = L.rLollipop * 1.72;
        mountSurfaceDecal('candy_lollipop_swirl_front', lolliDisc, emblemDecalMat, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        mountSurfaceDecal('candy_lollipop_swirl_back', lolliDisc, emblemDecalMat, [decalDiam, decalDiam], {
            face: '-y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const starGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 91 }));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.05 * S, 0.11 * S, 0.015 * S, 1, 2.4));
        for (let li = 0; li < 2; li++) {
            const tip = branchTips[li];
            const hangTop = [tip.pos[0], tip.pos[1] - 0.02 * S, tip.pos[2]];
            const hangBot = [tip.pos[0], tip.pos[1] - 0.36 * S, tip.pos[2]];
            makeStrutBetween(`candy_lantern_cord_${li + 1}`, hangTop, hangBot, 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            const lCap = makeMesh(`candy_lantern_cap_${li + 1}`, capGeo, matBrass);
            lCap.position.set(hangBot[0], hangBot[1] + 0.02 * S, hangBot[2]);
            const lStar = markNamedPart(makeMesh(`candy_sugar_lantern_${li + 1}`, starGeo, matGlow, false));
            lStar.position.set(hangBot[0], hangBot[1] - 0.12 * S, hangBot[2]);
            lStar.rotation.y = li * 0.9;
            animGroup.add(lCap, lStar);
        }
        starGeo.dispose();
        capGeo.dispose();

        const gumConfigs = [
            { x: 0.86 * S, z: 0.44 * S, r: 0.18 * S, h: 0.26 * S, mat: matGlaze },
            { x: 0.68 * S, z: -0.68 * S, r: 0.21 * S, h: 0.32 * S, mat: matCanopyA },
            { x: -0.62 * S, z: -0.74 * S, r: 0.16 * S, h: 0.24 * S, mat: matCanopyB }
        ];
        for (const [gi, gc] of gumConfigs.entries()) {
            const gBaseY = turfY0 + L.turfH * 0.72;
            const stemPts = [[0, 0], [gc.r * 0.42, 0], [gc.r * 0.34, gc.h * 0.56], [0, gc.h * 0.56]];
            const stem = makeMesh(`candy_gumdrop_stem_${gi + 1}`, makeLatheProfile(stemPts, lodSeg(12, 8)), matWafer);
            stem.position.set(gc.x, gBaseY - 0.03 * S, gc.z);
            const capPts = [
                [0, 0],
                [gc.r * 0.92, 0.01 * S],
                [gc.r, gc.h * 0.22],
                [gc.r * 0.76, gc.h * 0.52],
                [0, gc.h * 0.62]
            ];
            const cap = makeMesh(`candy_gumdrop_cap_${gi + 1}`, makeLatheProfile(capPts, lodSeg(14, 10)), gc.mat);
            cap.position.set(gc.x, gBaseY + gc.h * 0.44, gc.z);
            cap.rotation.set((rand() - 0.5) * 0.12, gi * 1.1, (rand() - 0.5) * 0.12);
            animGroup.add(stem, cap);
        }
    }

    addSocket('front_entry', animGroup, [0, turfY0 + L.turfH, L.rTurf * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_candy_tree_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_candy_tree_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_candy_tree_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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