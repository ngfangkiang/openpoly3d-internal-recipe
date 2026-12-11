// Asset: candy_bush | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Plump cotton-candy cloud-puff shrub on a sugar-cookie plinth with glossy gumdrops & peppermint lollipops.

export const meta = {
    id: 'candy_bush',
    name: 'Candy Bush',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_glow_berries', 'equippable_sockets'],
    sceneTags: ['candy', 'bush', 'shrub', 'fairytale', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cotton_berry', options: ['cotton_berry', 'mint_sherbet', 'lemon_peach'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasLollipopsAndRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cotton Berry Bush',
            values: { colorway: 'cotton_berry', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasLollipopsAndRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tiny Mint Sprout',
            values: { colorway: 'mint_sherbet', accentColor: '', foliageSpread: 0.82, canopyTiers: 1, hasLollipopsAndRibbon: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Peach Topiary',
            values: { colorway: 'lemon_peach', accentColor: '', foliageSpread: 1.22, canopyTiers: 3, hasLollipopsAndRibbon: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Starlight Sugar Bush',
            values: { colorway: 'cotton_berry', accentColor: '#FF4FD8', foliageSpread: 1.05, canopyTiers: 2, hasLollipopsAndRibbon: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Bare Sherbet',
            values: { colorway: 'mint_sherbet', accentColor: '#00E5FF', foliageSpread: 1.15, canopyTiers: 3, hasLollipopsAndRibbon: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['peppermint_lollipop_tree', 'gingerbread_cottage', 'sugar_crystal_lantern', 'frosting_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cotton_berry', 'mint_sherbet', 'lemon_peach'], 'cotton_berry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.82, 1.22, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasLollipopsAndRibbon = options.hasLollipopsAndRibbon !== undefined ? Boolean(options.hasLollipopsAndRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasLollipopsAndRibbon, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cotton_berry: {
            puffMain: '#F47EB6', puffSub: '#FFD1E6', frosting: '#FFF6EB',
            biscuit: '#C8925A', stem: '#7A4A2A', leaf: '#5BC489',
            ribbon: '#4DA6FF', glaze: '#FF4F8B', swirl: '#FFFFFF', glow: '#FF6AE6'
        },
        mint_sherbet: {
            puffMain: '#63D2A6', puffSub: '#C9F7E4', frosting: '#FFF9F0',
            biscuit: '#C49462', stem: '#6E4528', leaf: '#3BA374',
            ribbon: '#FF6B9D', glaze: '#36C9FF', swirl: '#FFF6E5', glow: '#40F0FF'
        },
        lemon_peach: {
            puffMain: '#FFA06E', puffSub: '#FFE08A', frosting: '#FFF7EC',
            biscuit: '#BD8652', stem: '#754626', leaf: '#6BC259',
            ribbon: '#E84A7F', glaze: '#FF6B4A', swirl: '#FFF6E5', glow: '#FFB838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cotton_berry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        canopyTiers,
        hasLollipopsAndRibbon,
        rPlinth: 0.62 * foliageSpread * S,
        plinthH: 0.13 * S,
        rFrosting: 0.54 * foliageSpread * S,
        frostingH: 0.11 * S,
        rTrunkBase: 0.15 * S,
        rTrunkTop: 0.10 * S,
        trunkH: 0.34 * S,
        rCorePuff: 0.36 * foliageSpread * S,
        rRingPuff: 0.25 * foliageSpread * S,
        rMidPuff: 0.22 * foliageSpread * S,
        rCrownPuff: 0.20 * foliageSpread * S,
        rBerry: 0.052 * S,
        rGlowBerry: 0.044 * S,
        rLolli: 0.145 * S,
        lolliThick: 0.046 * S,
        rStick: 0.017 * S
    });

    const matBiscuit = makeMat('mat_candy_biscuit', 'stone_mineral', { color: pal.biscuit, roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matStem = makeMat('mat_candy_stem', 'wood_natural', { color: pal.stem, roughness: 0.74, metalness: 0.02, microKind: 'bark', aoMode: 'warm' });
    const matPuffMain = makeMat('mat_candy_puff_main', 'primary_surface', { color: pal.puffMain, roughness: 0.44, metalness: 0.03, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04 });
    const matPuffSub = makeMat('mat_candy_puff_sub', 'secondary_trim', { color: pal.puffSub, roughness: 0.46, metalness: 0.03, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.05 });
    const matFrosting = makeMat('mat_candy_frosting', 'secondary_trim', { color: pal.frosting, roughness: 0.40, metalness: 0.04, aoMode: 'warm' });
    const matLeaf = makeMat('mat_candy_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.48, metalness: 0.03, aoMode: 'warm' });
    const matRibbon = makeMat('mat_candy_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.58, metalness: 0.04, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlaze = makeMat('mat_candy_glaze', 'glass_clear', { color: pal.glaze, roughness: 0.12, metalness: 0.12, clearcoat: 0.7, clearcoatRoughness: 0.1 });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cotton_berry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_biscuit) matByName.mat_candy_biscuit.color.set(p.biscuit);
        if (matByName.mat_candy_stem) matByName.mat_candy_stem.color.set(p.stem);
        if (matByName.mat_candy_puff_main) matByName.mat_candy_puff_main.color.set(p.puffMain);
        if (matByName.mat_candy_puff_sub) matByName.mat_candy_puff_sub.color.set(p.puffSub);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_leaf) matByName.mat_candy_leaf.color.set(p.leaf);
        if (matByName.mat_candy_ribbon) matByName.mat_candy_ribbon.color.set(p.ribbon);
        if (matByName.mat_candy_glaze) matByName.mat_candy_glaze.color.set(p.glaze);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.20);
            setNightEmissive(matByName.mat_candy_glow, g, 1.45);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinth = markNamedPart(makeMesh('candy_biscuit_plinth', plinthGeo, matBiscuit));
    animGroup.add(plinth);

    const frostingGeo = makeSmoothBlob(L.rFrosting, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.1, scaleX: 1.0, scaleY: L.frostingH / L.rFrosting, scaleZ: 0.96, seed: 11 });
    const frostingCap = markNamedPart(makeMesh('candy_frosting_mound', frostingGeo, matFrosting));
    frostingCap.position.set(0, L.plinthH + L.frostingH * 0.36, 0);
    animGroup.add(frostingCap);

    const pebbleGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.06, seed: 23 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const dist = L.rPlinth * 0.76;
        const peb = makeMesh(`sugar_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matGlaze : matPuffSub);
        peb.position.set(Math.cos(ang) * dist, L.plinthH + 0.018 * S, Math.sin(ang) * dist);
        peb.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const trunkBaseY = L.plinthH * 0.55;
    const trunkGeo = makeLatheProfile([
        [0, 0],
        [L.rTrunkBase * 1.45, 0],
        [L.rTrunkBase * 1.15, L.trunkH * 0.25],
        [L.rTrunkTop * 1.08, L.trunkH * 0.70],
        [L.rTrunkTop, L.trunkH],
        [0, L.trunkH]
    ], 14);
    const trunk = markNamedPart(makeMesh('candy_wafer_trunk', trunkGeo, matStem));
    trunk.position.set(0, trunkBaseY, 0);
    animGroup.add(trunk);

    const coreY = L.plinthH + L.frostingH * 0.55 + L.rCorePuff * 0.76;
    for (let b = 0; b < 3; b++) {
        const bAng = (b / 3) * Math.PI * 2 + 0.45;
        makeStrutBetween(
            `wafer_branch_${b + 1}`,
            [Math.cos(bAng) * 0.05 * S, trunkBaseY + L.trunkH * 0.45, Math.sin(bAng) * 0.05 * S],
            [Math.cos(bAng) * L.rCorePuff * 0.72, coreY - 0.02 * S, Math.sin(bAng) * L.rCorePuff * 0.72],
            [0.058 * S, 0.040 * S],
            matStem,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 10 }
        );
    }

    const corePuff = markNamedPart(makeMesh(
        'candy_puff_core',
        makeSmoothBlob(L.rCorePuff, { wSeg: 14, hSeg: 11, amp: 0.10, freq: 2.6, scaleX: 1.06, scaleY: 0.88, scaleZ: 1.04, seed: 31 }),
        matPuffMain
    ));
    corePuff.position.set(0, coreY, 0);
    animGroup.add(corePuff);

    const ringCount = 5;
    const ringRadius = L.rCorePuff * 0.78;
    const ringY = coreY - 0.045 * S;
    const puffCenters = [[0, coreY, 0, L.rCorePuff]];
    for (let i = 0; i < ringCount; i++) {
        const ang = (i / ringCount) * Math.PI * 2 + 0.22;
        const rLocal = L.rRingPuff * (0.94 + (i % 2) * 0.11);
        const px = Math.cos(ang) * ringRadius;
        const pz = Math.sin(ang) * ringRadius;
        const py = ringY + ((i % 2) === 0 ? 0.025 * S : -0.015 * S);
        const puff = makeMesh(
            `candy_puff_ring_${i + 1}`,
            makeSmoothBlob(rLocal, { wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.9, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.05, seed: 41 + i * 7 }),
            i % 2 === 0 ? matPuffMain : matPuffSub
        );
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(puff);
        puffCenters.push([px, py, pz, rLocal]);
    }

    let topCrownY = coreY + L.rCorePuff * 0.86;

    if (L.canopyTiers >= 2) {
        const midY = coreY + L.rCorePuff * 0.52;
        const midDist = L.rCorePuff * 0.44;
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.78;
            const mx = Math.cos(ang) * midDist;
            const mz = Math.sin(ang) * midDist;
            const mp = markNamedPart(makeMesh(
                `candy_puff_mid_${i + 1}`,
                makeSmoothBlob(L.rMidPuff, { wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.8, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.04, seed: 71 + i * 11 }),
                i === 1 ? matPuffSub : matPuffMain
            ));
            mp.position.set(mx, midY + (i === 0 ? 0.02 * S : 0), mz);
            mp.rotation.set((rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.10);
            animGroup.add(mp);
            puffCenters.push([mx, midY, mz, L.rMidPuff]);
        }
        topCrownY = midY + L.rMidPuff * 0.82;
    }

    if (L.canopyTiers >= 3) {
        const crownY = coreY + L.rCorePuff * 0.98;
        const crownPuff = markNamedPart(makeMesh(
            'candy_puff_crown',
            makeSmoothBlob(L.rCrownPuff, { wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.7, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.02, seed: 103 }),
            matPuffSub
        ));
        crownPuff.position.set(0.02 * S, crownY, -0.01 * S);
        animGroup.add(crownPuff);
        puffCenters.push([0.02 * S, crownY, -0.01 * S, L.rCrownPuff]);

        for (const [idx, sx, sz] of [[1, 0.16 * S, 0.08 * S], [2, -0.15 * S, -0.09 * S]]) {
            const hiPuff = makeMesh(
                `candy_puff_high_${idx}`,
                makeSmoothBlob(L.rCrownPuff * 0.72, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.06, scaleY: 0.86, scaleZ: 1.04, seed: 117 + idx * 5 }),
                matPuffMain
            );
            hiPuff.position.set(sx, crownY - 0.05 * S, sz);
            animGroup.add(hiPuff);
        }
        topCrownY = crownY + L.rCrownPuff * 0.90;
    }

    const swirlH = 0.14 * S;
    const swirlGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.095 * S, swirlH * 0.34],
        [0.068 * S, swirlH * 0.64],
        [0.032 * S, swirlH * 0.88],
        [0, swirlH]
    ], 16);
    const crownSwirl = markNamedPart(makeMesh('candy_cream_dollop', swirlGeo, matFrosting));
    crownSwirl.position.set(0, topCrownY - 0.04 * S, 0);
    animGroup.add(crownSwirl);
    topCrownY = topCrownY + swirlH - 0.04 * S;

    const leafPts = [
        [0, 0], [0.062 * S, 0.045 * S], [0.072 * S, 0.125 * S],
        [0.038 * S, 0.195 * S], [0, 0.225 * S],
        [-0.038 * S, 0.195 * S], [-0.072 * S, 0.125 * S], [-0.062 * S, 0.045 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.55;
        const lx = Math.cos(ang) * (L.rFrosting * 0.70);
        const lz = Math.sin(ang) * (L.rFrosting * 0.70);
        const leaf = makeMesh(`candy_mint_leaf_${i + 1}`, leafGeo, matLeaf);
        leaf.position.set(lx, L.plinthH + L.frostingH * 0.42, lz);
        leaf.rotation.set(0, -ang + Math.PI * 0.5, 0);
        leaf.rotateX(0.95);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 53 });
    const berryAngles = [0.25, 1.05, 1.95, 2.85, 3.70, 4.65, 5.45, 0.65];
    for (let i = 0; i < berryAngles.length; i++) {
        const ang = berryAngles[i];
        const tierLift = i >= 6 ? (L.canopyTiers >= 2 ? 0.20 * S : 0.10 * S) : (i % 2 === 0 ? 0.06 * S : -0.02 * S);
        const rDist = (i >= 6 ? L.rCorePuff * 0.68 : L.rCorePuff * 0.78 + L.rRingPuff * 0.72);
        const bx = Math.cos(ang) * rDist;
        const bz = Math.sin(ang) * rDist;
        const by = coreY + tierLift;
        const berry = makeMesh(`candy_gumdrop_${i + 1}`, berryGeo, matGlaze);
        berry.position.set(bx, by, bz);
        animGroup.add(berry);
    }
    berryGeo.dispose();

    const glowGeo = makeSmoothBlob(L.rGlowBerry, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.96, scaleY: 1.12, scaleZ: 0.96, seed: 67 });
    const calyxGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.046 * S, 0.026 * S], [0.024 * S, 0.034 * S], [0, 0.030 * S]
    ], 10);
    const glowSpots = [
        [0.72, 0.08 * S], [2.25, 0.12 * S], [3.82, 0.05 * S], [5.15, 0.14 * S], [1.45, 0.24 * S]
    ];
    for (let i = 0; i < glowSpots.length; i++) {
        const [ang, lift] = glowSpots[i];
        const rOut = (i === 4 ? L.rCorePuff * 0.62 : L.rCorePuff * 0.76 + L.rRingPuff * 0.68);
        const gx = Math.cos(ang) * rOut;
        const gz = Math.sin(ang) * rOut;
        const gy = coreY + lift + (L.canopyTiers >= 2 && i === 4 ? 0.14 * S : 0);
        const cup = makeMesh(`glow_berry_calyx_${i + 1}`, calyxGeo, matBrass);
        cup.position.set(gx, gy - 0.034 * S, gz);
        const gem = makeMesh(`glow_sugar_berry_${i + 1}`, glowGeo, matGlow, false);
        gem.position.set(gx, gy, gz);
        animGroup.add(cup, gem);
    }
    glowGeo.dispose();
    calyxGeo.dispose();

    if (L.hasLollipopsAndRibbon) {
        const swirlDecalMat = makeCanvasDecal('mat_lollipop_swirl_decal', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
            ctx2d.fillStyle = pal.swirl;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.glaze;
            ctx2d.lineWidth = w * 0.095;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            for (let t = 0; t <= 90; t++) {
                const f = t / 90;
                const a = f * Math.PI * 5.2;
                const rr = f * rMax * 0.86;
                const px = cx + Math.cos(a) * rr;
                const py = cy + Math.sin(a) * rr;
                if (t === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }, { width: 512, height: 512, roughness: 0.14, metalness: 0.08, clipCircle: true });

        const lolliDiscGeo = makeLatheProfile([
            [0, -L.lolliThick * 0.5],
            [L.rLolli * 0.86, -L.lolliThick * 0.5],
            [L.rLolli, -L.lolliThick * 0.22],
            [L.rLolli, L.lolliThick * 0.22],
            [L.rLolli * 0.86, L.lolliThick * 0.5],
            [0, L.lolliThick * 0.5]
        ], 20);
        lolliDiscGeo.rotateX(Math.PI * 0.5);

        const lolliSpecs = [
            { tag: 'front_r', base: [0.22 * foliageSpread * S, coreY + 0.04 * S, 0.14 * foliageSpread * S], tip: [0.46 * foliageSpread * S, coreY + 0.42 * S + (L.canopyTiers - 1) * 0.08 * S, 0.24 * foliageSpread * S], yaw: 0.48, rScale: 1.0 },
            { tag: 'back_l', base: [-0.20 * foliageSpread * S, coreY + 0.06 * S, -0.15 * foliageSpread * S], tip: [-0.40 * foliageSpread * S, coreY + 0.48 * S + (L.canopyTiers - 1) * 0.09 * S, -0.26 * foliageSpread * S], yaw: -2.45, rScale: 0.84 }
        ];

        for (const sp of lolliSpecs) {
            makeStrutBetween(`lollipop_stick_${sp.tag}`, sp.base, sp.tip, L.rStick, matFrosting, { parent: animGroup, embedA: 0.06 * S, embedB: 0.04 * S, radialSeg: 10 });
            const collar = makeMesh(`lollipop_ferrule_${sp.tag}`, makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.012 * S, 1, 2.5), matBrass);
            collar.position.set(sp.tip[0], sp.tip[1] - L.rLolli * sp.rScale * 0.82, sp.tip[2]);
            animGroup.add(collar);

            const disc = markNamedPart(makeMesh(`lollipop_disc_${sp.tag}`, lolliDiscGeo, matGlaze));
            disc.position.set(sp.tip[0], sp.tip[1], sp.tip[2]);
            disc.rotation.set(0, sp.yaw, 0);
            disc.scale.set(sp.rScale, sp.rScale, sp.rScale);
            animGroup.add(disc);

            const dSize = L.rLolli * 2 * 0.84 * sp.rScale;
            mountSurfaceDecal(`lollipop_swirl_f_${sp.tag}`, disc, swirlDecalMat, [dSize, dSize], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
            mountSurfaceDecal(`lollipop_swirl_b_${sp.tag}`, disc, swirlDecalMat, [dSize, dSize], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
        }
        lolliDiscGeo.dispose();

        const bowX = -0.28 * foliageSpread * S;
        const bowY = L.plinthH + L.frostingH * 0.88 + 0.05 * S;
        const bowZ = L.rFrosting * 0.72;
        const bowKnot = markNamedPart(makeMesh('candy_ribbon_knot', makeRoundedBox(0.075 * S, 0.068 * S, 0.062 * S, 0.022 * S, 2, 2.4), matBrass));
        bowKnot.position.set(bowX, bowY, bowZ);
        bowKnot.rotation.y = -0.38;
        animGroup.add(bowKnot);

        for (const sgn of [-1, 1]) {
            const loopPts = [
                [0, 0, 0],
                [sgn * 0.065 * S, 0.055 * S, 0.018 * S],
                [sgn * 0.135 * S, 0.025 * S, 0.006 * S],
                [sgn * 0.115 * S, -0.048 * S, 0.014 * S],
                [0, -0.012 * S, 0]
            ];
            const loopGeo = makeTaperedTube(loopPts, [0.020 * S, 0.032 * S, 0.036 * S, 0.028 * S, 0.018 * S], 14, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1] });
            const loopMesh = makeMesh(`candy_ribbon_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
            loopMesh.position.set(bowX, bowY, bowZ);
            loopMesh.rotation.y = -0.38;
            animGroup.add(loopMesh);

            const tailPts = [
                [sgn * 0.018 * S, -0.015 * S, 0],
                [sgn * 0.055 * S, -0.078 * S, 0.024 * S],
                [sgn * 0.095 * S, -0.145 * S, 0.032 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.022 * S, 0.028 * S, 0.034 * S], 10, 8, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1] });
            const tailMesh = makeMesh(`candy_ribbon_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon);
            tailMesh.position.set(bowX, bowY, bowZ);
            tailMesh.rotation.y = -0.38;
            animGroup.add(tailMesh);
        }

        const badgeX = 0.24 * foliageSpread * S;
        const badgeZ = L.rPlinth * 0.68;
        const badgeBoard = markNamedPart(makeMesh('candy_wafer_signet', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.044 * S, 0.016 * S, 2, 2.45)), matBiscuit));
        badgeBoard.position.set(badgeX, L.plinthH + 0.085 * S, badgeZ);
        badgeBoard.rotation.set(-0.14, 0.34, 0);
        animGroup.add(badgeBoard);

        const starCrestMat = makeCanvasDecal('mat_candy_signet_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.frosting;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glaze;
            ctx2d.lineWidth = w * 0.07;
            ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
            ctx2d.fillStyle = pal.glaze;
            ctx2d.beginPath();
            const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.28, rIn = w * 0.13;
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
                const rr = k % 2 === 0 ? rOut : rIn;
                const sx = cx + Math.cos(a) * rr;
                const sy = cy + Math.sin(a) * rr;
                if (k === 0) ctx2d.moveTo(sx, sy);
                else ctx2d.lineTo(sx, sy);
            }
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.32, metalness: 0.08 });
        mountSurfaceDecal('candy_signet_crest', badgeBoard, starCrestMat, [0.13 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topCrownY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_candy_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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