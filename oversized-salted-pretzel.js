// Asset: oversized_salted_pretzel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'oversized_salted_pretzel',
    name: 'Oversized Salted Pretzel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pretzel', 'bakery', 'food', 'snack', 'salt', 'bavarian', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'bavarian_golden', options: ['bavarian_golden', 'dark_lye', 'cinnamon_glaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doughThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasDipCupAndBoard: { type: 'boolean', group: 'structure', default: true },
        saltDensity: { type: 'select', group: 'structure', default: 'generous', options: ['light', 'generous', 'extra_chunky'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bavarian Bakery Hero',
            values: { bakeStyle: 'bavarian_golden', accentColor: '', doughThickness: 1.0, hasDipCupAndBoard: true, saltDensity: 'generous', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Street Snack Pretzel',
            values: { bakeStyle: 'bavarian_golden', accentColor: '', doughThickness: 0.82, hasDipCupAndBoard: false, saltDensity: 'light', nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Oktoberfest Feast Platter',
            values: { bakeStyle: 'dark_lye', accentColor: '', doughThickness: 1.22, hasDipCupAndBoard: true, saltDensity: 'extra_chunky', nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Warm Oven Night Display',
            values: { bakeStyle: 'dark_lye', accentColor: '#FF9E2C', doughThickness: 1.05, hasDipCupAndBoard: true, saltDensity: 'generous', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cinnamon Glaze Jumbo',
            values: { bakeStyle: 'cinnamon_glaze', accentColor: '#FF7043', doughThickness: 1.12, hasDipCupAndBoard: false, saltDensity: 'extra_chunky', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['artisan_sourdough_loaf', 'bavarian_beer_stein', 'warm_cheese_fondue_pot', 'caramel_apple_skewer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bakeStyle = pick(options.bakeStyle, ['bavarian_golden', 'dark_lye', 'cinnamon_glaze'], 'bavarian_golden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doughThickness = clamp(options.doughThickness, 0.80, 1.25, 1.0);
    const hasDipCupAndBoard = options.hasDipCupAndBoard !== undefined ? Boolean(options.hasDipCupAndBoard) : true;
    const saltDensity = pick(options.saltDensity, ['light', 'generous', 'extra_chunky'], 'generous');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, accentColor, doughThickness, hasDipCupAndBoard, saltDensity, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bavarian_golden: { crust: '#B86928', crustDark: '#7C3E12', crumb: '#F5E3BE', dip: '#F2B830', salt: '#FAF7F0', paper: '#E8D6B9', sleeveAccent: '#2F6FD6' },
        dark_lye: { crust: '#7A3B14', crustDark: '#4D2209', crumb: '#F2DCB2', dip: '#E89B25', salt: '#FFFFFF', paper: '#DFC9A6', sleeveAccent: '#C93B4B' },
        cinnamon_glaze: { crust: '#A65422', crustDark: '#6C3110', crumb: '#FAE9C8', dip: '#FFF3DC', salt: '#FFF6E5', paper: '#F0DEC2', sleeveAccent: '#8C4A27' }
    };
    const pal = PALETTES[bakeStyle] || PALETTES.bavarian_golden;
    const dipHex = resolveHex(accentColor, pal.dip);

    const L = strictLayout({
        S,
        doughThickness,
        hasDipCupAndBoard: hasDipCupAndBoard ? 1 : 0,
        boardW: 0.66 * S,
        boardD: 0.45 * S,
        boardH: 0.028 * S,
        handleLen: 0.105 * S,
        handleW: 0.115 * S,
        linerH: 0.0045 * S,
        rBelly: 0.044 * S * doughThickness,
        rEar: 0.032 * S * doughThickness,
        rArm: 0.022 * S * doughThickness,
        pretzelHalfW: 0.215 * S,
        pretzelHalfD: 0.155 * S,
        pretzelOffX: hasDipCupAndBoard ? 0.055 * S : 0,
        pretzelOffZ: hasDipCupAndBoard ? -0.012 * S : 0,
        baseY: hasDipCupAndBoard ? (0.028 + 0.0045) * S : 0,
        rCup: 0.056 * S,
        cupH: 0.064 * S,
        cupX: -0.242 * S,
        cupZ: 0.132 * S,
        butterX: -0.232 * S,
        butterZ: -0.125 * S,
        rGrommet: 0.018 * S,
        rSalt: (saltDensity === 'extra_chunky' ? 0.0098 : saltDensity === 'light' ? 0.0072 : 0.0085) * S
    });

    const matCrust = makeMat('mat_pretzel_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.42, metalness: 0.02, aoMode: 'warm',
        clearcoat: 0.20, clearcoatRoughness: 0.34, microKind: 'cork'
    });
    const matCrustDark = makeMat('mat_pretzel_crust_dark', 'organic_skin', {
        color: pal.crustDark, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matCrumb = makeMat('mat_pretzel_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.86, metalness: 0.0, aoMode: 'warm', microKind: 'cloth'
    });
    const matSalt = makeMat('mat_pretzel_salt', 'stone_mineral', {
        color: pal.salt, roughness: 0.18, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matWood = makeMat('mat_serving_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_board_trim', 'wood_natural', {
        color: '#6E4726', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_dip_ramekin', 'secondary_trim', {
        color: '#F4EFE6', roughness: 0.24, metalness: 0.06, clearcoat: 0.28, clearcoatRoughness: 0.20
    });
    const matDip = makeMat('mat_dip_sauce', 'emissive_core', {
        color: dipHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14,
        emissive: dipHex, emissiveIntensity: nightMode ? 0.85 : 0.05,
        dayEmissive: dipHex, dayEmissiveIntensity: 0.05,
        nightEmissive: dipHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matPaper = makeMat('mat_bakery_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHerb = makeMat('mat_chive_herb', 'cloth_accent', {
        color: '#4E9A42', roughness: 0.52, metalness: 0.0
    });
    const matButter = makeMat('mat_butter_pat', 'organic_skin', {
        color: '#FBE59B', roughness: 0.32, metalness: 0.0, aoMode: 'warm'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.bavarian_golden;
        const dHex = rHex(applied.accentColor, p.dip);
        if (matByName.mat_pretzel_crust) matByName.mat_pretzel_crust.color.set(p.crust);
        if (matByName.mat_pretzel_crust_dark) matByName.mat_pretzel_crust_dark.color.set(p.crustDark);
        if (matByName.mat_pretzel_crumb) matByName.mat_pretzel_crumb.color.set(p.crumb);
        if (matByName.mat_pretzel_salt) matByName.mat_pretzel_salt.color.set(p.salt);
        if (matByName.mat_bakery_paper) matByName.mat_bakery_paper.color.set(p.paper);
        if (matByName.mat_dip_sauce) {
            matByName.mat_dip_sauce.color.set(dHex);
            setDayEmissive(matByName.mat_dip_sauce, dHex, 0.05);
            setNightEmissive(matByName.mat_dip_sauce, dHex, 0.85);
        }
    });

    const evalPretzelSample = (t) => {
        const sgn = t >= 0 ? 1 : -1;
        const u = Math.abs(t);
        let x = 0;
        let z = 0;
        let r = L.rBelly;
        let yLift = 0;

        if (u <= 0.36) {
            const p = u / 0.36;
            const ang = p * Math.PI * 0.72;
            x = sgn * Math.sin(ang) * L.pretzelHalfW * 0.98;
            z = Math.cos(ang) * L.pretzelHalfD * 0.88;
            r = L.rBelly * (1 - 0.28 * p * p);
            yLift = 0;
        } else if (u <= 0.64) {
            const p = (u - 0.36) / 0.28;
            const x0 = sgn * Math.sin(Math.PI * 0.72) * L.pretzelHalfW * 0.98;
            const z0 = Math.cos(Math.PI * 0.72) * L.pretzelHalfD * 0.88;
            const x1 = sgn * 0.145 * S;
            const z1 = -L.pretzelHalfD * 0.96;
            const x2 = sgn * 0.032 * S;
            const z2 = -0.055 * S;
            const x3 = -sgn * 0.022 * S;
            const z3 = -0.008 * S;
            const q = 1 - p;
            x = q * q * q * x0 + 3 * q * q * p * x1 + 3 * q * p * p * x2 + p * p * p * x3;
            z = q * q * q * z0 + 3 * q * q * p * z1 + 3 * q * p * p * z2 + p * p * p * z3;
            r = L.rEar * (1 - p) + L.rArm * p;
            const arch = Math.sin(p * Math.PI);
            yLift = sgn > 0 ? L.rArm * 1.48 * arch : L.rArm * 0.10 * arch;
        } else {
            const p = (u - 0.64) / 0.36;
            const x0 = -sgn * 0.022 * S;
            const z0 = -0.008 * S;
            const x1 = -sgn * 0.072 * S;
            const z1 = 0.042 * S;
            const x2 = -sgn * 0.128 * S;
            const z2 = 0.090 * S;
            const x3 = -sgn * 0.146 * S;
            const z3 = 0.102 * S;
            const q = 1 - p;
            x = q * q * q * x0 + 3 * q * q * p * x1 + 3 * q * p * p * x2 + p * p * p * x3;
            z = q * q * q * z0 + 3 * q * q * p * z1 + 3 * q * p * p * z2 + p * p * p * z3;
            r = L.rArm * (1.0 - 0.10 * p + 0.18 * Math.pow(p, 3));
            const restOnBelly = L.rBelly * 0.96 * Math.sin(p * Math.PI * 0.5);
            yLift = restOnBelly + (sgn > 0 ? L.rArm * 0.55 * (1 - p) : 0);
        }

        const y = L.baseY + r * 0.88 + yLift;
        return { pos: [x + L.pretzelOffX, y, z + L.pretzelOffZ], r };
    };

    const pretzelGroup = makeGroup('pretzel_assembly');
    animGroup.add(pretzelGroup);

    const knotPts = [];
    const knotRadii = [];
    const sampleCount = 48;
    for (let i = 0; i <= sampleCount; i++) {
        const t = -1 + (2 * i) / sampleCount;
        const sm = evalPretzelSample(t);
        knotPts.push(sm.pos);
        knotRadii.push(sm.r);
    }

    const knotGeo = makeTaperedTube(knotPts, knotRadii, 48, 14, { profile: 'round', capEnds: true });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_dough_knot', knotGeo, matCrust)));
    knotGeo.dispose();

    const twistBridgePts = [];
    const twistBridgeRadii = [];
    for (let i = 0; i <= 10; i++) {
        const t = 0.48 + (i / 10) * 0.24;
        const sm = evalPretzelSample(t);
        twistBridgePts.push([sm.pos[0], sm.pos[1] + sm.r * 0.18, sm.pos[2]]);
        twistBridgeRadii.push(sm.r * 0.94);
    }
    const twistBridgeGeo = makeTaperedTube(twistBridgePts, twistBridgeRadii, 12, 10, { profile: 'round', capEnds: true });
    pretzelGroup.add(makeMesh('pretzel_twist_crest', twistBridgeGeo, matCrust));
    twistBridgeGeo.dispose();

    const crumbPts = [];
    const crumbRadii = [];
    const lipTopPts = [];
    const lipBotPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = -0.18 + (i / 12) * 0.36;
        const sm = evalPretzelSample(t);
        const swell = Math.sin(((i / 12) * Math.PI));
        crumbPts.push([sm.pos[0], sm.pos[1] + sm.r * 0.62, sm.pos[2] + sm.r * 0.42]);
        crumbRadii.push(L.rBelly * (0.14 + 0.24 * swell));
        lipTopPts.push([sm.pos[0], sm.pos[1] + sm.r * 0.80, sm.pos[2] + sm.r * 0.22]);
        lipBotPts.push([sm.pos[0], sm.pos[1] + sm.r * 0.42, sm.pos[2] + sm.r * 0.64]);
    }
    const crumbGeo = makeTaperedTube(crumbPts, crumbRadii, 14, 8, { profile: 'ribbon', aspect: 0.65, capEnds: true });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_belly_crumb', crumbGeo, matCrumb)));
    crumbGeo.dispose();

    const lipTopGeo = makeTaperedTube(lipTopPts, L.rBelly * 0.15, 14, 8, { profile: 'round', capEnds: true });
    pretzelGroup.add(makeMesh('pretzel_score_lip_upper', lipTopGeo, matCrustDark));
    lipTopGeo.dispose();

    const lipBotGeo = makeTaperedTube(lipBotPts, L.rBelly * 0.14, 14, 8, { profile: 'round', capEnds: true });
    pretzelGroup.add(makeMesh('pretzel_score_lip_lower', lipBotGeo, matCrustDark));
    lipBotGeo.dispose();

    for (const [idx, endT] of [[-1, -0.98], [1, 0.98]]) {
        const sm = evalPretzelSample(endT);
        const nubGeo = makeSmoothBlob(sm.r * 1.12, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: idx > 0 ? 11 : 23 });
        const nub = makeMesh(idx > 0 ? 'pretzel_arm_nub_l' : 'pretzel_arm_nub_r', nubGeo, matCrustDark);
        nub.position.set(sm.pos[0], sm.pos[1] - sm.r * 0.08, sm.pos[2]);
        pretzelGroup.add(nub);
        nubGeo.dispose();
    }

    const sleeveGeo = makeLatheProfile([
        [L.rEar * 0.92, -0.028 * S],
        [L.rEar * 1.14, -0.026 * S],
        [L.rEar * 1.16, 0.026 * S],
        [L.rEar * 0.92, 0.028 * S]
    ], 14);
    const sleeveSm = evalPretzelSample(0.28);
    const sleeveMesh = markNamedPart(makeMesh('pretzel_bakery_cuff', sleeveGeo, matPaper));
    sleeveMesh.position.set(sleeveSm.pos[0], sleeveSm.pos[1], sleeveSm.pos[2]);
    sleeveMesh.rotation.set(Math.PI * 0.5, 0, -0.42);
    pretzelGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const saltCount = saltDensity === 'light' ? 14 : saltDensity === 'extra_chunky' ? 36 : 24;
    const saltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rSalt, 0)));
    for (let i = 0; i < saltCount; i++) {
        const frac = (i + 0.5) / saltCount;
        const t = -0.90 + frac * 1.80;
        if (Math.abs(t) < 0.14 && i % 2 === 0) continue;
        const sm = evalPretzelSample(t);
        const sideJitter = (rand() - 0.5) * sm.r * 0.72;
        const zJitter = (rand() - 0.5) * sm.r * 0.56;
        const sx = 0.78 + rand() * 0.52;
        const sy = 0.62 + rand() * 0.44;
        const sz = 0.78 + rand() * 0.48;
        const saltMesh = makeMesh(`pretzel_salt_crystal_${i + 1}`, saltGeo, matSalt);
        saltMesh.position.set(sm.pos[0] + sideJitter, sm.pos[1] + sm.r * 0.84, sm.pos[2] + zJitter);
        saltMesh.rotation.set((rand() - 0.5) * 0.9, rand() * Math.PI * 2, (rand() - 0.5) * 0.9);
        saltMesh.scale.set(sx, sy, sz);
        pretzelGroup.add(saltMesh);
    }
    saltGeo.dispose();

    if (hasDipCupAndBoard) {
        const boardGroup = makeGroup('serving_platter_assembly');
        animGroup.add(boardGroup);

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('serving_wood_board', boardGeo, matWood));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        boardGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen + 0.025 * S, L.boardH * 0.86, L.handleW, 0.010 * S, 2, 2.3));
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matWoodDark);
        handleMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.42, L.boardH * 0.5, -0.045 * S);
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrommet * 0.56, 0],
            [L.rGrommet, 0],
            [L.rGrommet, L.boardH * 0.96],
            [L.rGrommet * 0.56, L.boardH * 0.96],
            [L.rGrommet * 0.56, 0]
        ], 14));
        const grommetMesh = makeMesh('board_handle_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.66, L.boardH * 0.02, -0.045 * S);
        boardGroup.add(grommetMesh);
        grommetGeo.dispose();

        const linerGeo = makeRoundedBox(L.boardW * 0.72, L.linerH, L.boardD * 0.84, 0.002 * S, 1, 2.4);
        const linerMesh = markNamedPart(makeMesh('bakery_parchment_liner', linerGeo, matPaper));
        linerMesh.position.set(0.055 * S, L.boardH + L.linerH * 0.5, -0.008 * S);
        boardGroup.add(linerMesh);
        linerGeo.dispose();

        const decalLiner = makeCanvasDecal('decal_bavarian_liner', (ctx, w, h) => {
            ctx.fillStyle = pal.paper;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = pal.sleeveAccent;
            ctx.globalAlpha = 0.24;
            const step = 44;
            for (let y = 0; y < h; y += step) {
                for (let x = 0; x < w; x += step) {
                    if (((x / step) + (y / step)) % 2 === 0) {
                        ctx.fillRect(x, y, step, step);
                    }
                }
            }
            ctx.globalAlpha = 0.85;
            ctx.strokeStyle = '#6E4726';
            ctx.lineWidth = 6;
            ctx.strokeRect(18, 18, w - 36, h - 36);
            ctx.fillStyle = '#5A3A22';
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('BREZEL BAKERY', w * 0.5, h - 34, w - 64);
        }, { width: 512, height: 384, roughness: 0.86, transparent: true });
        mountSurfaceDecal('liner_pattern_decal', linerMesh, decalLiner, [L.boardW * 0.68, L.boardD * 0.78], {
            face: '+y', surfaceOffset: 0.003 * S
        });

        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCup * 0.74, 0],
            [L.rCup * 0.94, L.cupH * 0.35],
            [L.rCup, L.cupH * 0.90],
            [L.rCup * 1.04, L.cupH],
            [L.rCup * 0.84, L.cupH],
            [L.rCup * 0.78, L.cupH * 0.22],
            [0, L.cupH * 0.18]
        ], 18));
        const cupMesh = markNamedPart(makeMesh('dip_ceramic_ramekin', cupGeo, matCeramic));
        cupMesh.position.set(L.cupX, L.boardH - 0.002 * S, L.cupZ);
        boardGroup.add(cupMesh);
        cupGeo.dispose();

        const dipFillGeo = makeLatheProfile([
            [0, L.cupH * 0.76],
            [L.rCup * 0.82, L.cupH * 0.76],
            [L.rCup * 0.80, L.cupH * 0.88],
            [L.rCup * 0.35, L.cupH * 0.94],
            [0, L.cupH * 0.96]
        ], 16);
        const dipFillMesh = markNamedPart(makeMesh('dip_sauce_fill', dipFillGeo, matDip));
        dipFillMesh.position.set(L.cupX, L.boardH - 0.002 * S, L.cupZ);
        boardGroup.add(dipFillMesh);
        dipFillGeo.dispose();

        const swirlPts = [];
        const swirlRadii = [];
        for (let i = 0; i <= 14; i++) {
            const p = i / 14;
            const ang = p * Math.PI * 3.0;
            const rad = L.rCup * 0.52 * (1 - p * 0.85);
            swirlPts.push([Math.cos(ang) * rad, L.cupH * (0.90 + p * 0.11), Math.sin(ang) * rad]);
            swirlRadii.push((0.0068 - 0.0032 * p) * S);
        }
        const swirlGeo = makeTaperedTube(swirlPts, swirlRadii, 14, 6, { profile: 'round', capEnds: true });
        const swirlMesh = makeMesh('dip_sauce_swirl', swirlGeo, matDip);
        swirlMesh.position.set(L.cupX, L.boardH - 0.002 * S, L.cupZ);
        boardGroup.add(swirlMesh);
        swirlGeo.dispose();

        const chiveGeo = makeRoundedBox(0.011 * S, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2.2);
        for (const [ci, cx, cz, ry] of [
            [1, 0.014, 0.010, 0.5],
            [2, -0.016, 0.012, -0.8],
            [3, 0.006, -0.016, 1.2],
            [4, -0.010, -0.012, 2.1]
        ]) {
            const chive = makeMesh(`dip_chive_garnish_${ci}`, chiveGeo, matHerb);
            chive.position.set(L.cupX + cx * S, L.boardH + L.cupH * 0.93, L.cupZ + cz * S);
            chive.rotation.y = ry;
            boardGroup.add(chive);
        }
        chiveGeo.dispose();

        const spreaderPts = [
            [-0.032 * S, 0, -0.022 * S],
            [0.012 * S, 0.018 * S, 0.010 * S],
            [0.048 * S, 0.034 * S, 0.034 * S]
        ];
        const spreaderGeo = makeTaperedTube(spreaderPts, [0.0085 * S, 0.0055 * S, 0.0065 * S], 10, 8, { profile: 'ribbon', aspect: 0.45, capEnds: true });
        const spreaderMesh = makeMesh('dip_wooden_spreader', spreaderGeo, matWoodDark);
        spreaderMesh.position.set(L.cupX - 0.012 * S, L.boardH + L.cupH * 0.88, L.cupZ + 0.008 * S);
        boardGroup.add(spreaderMesh);
        spreaderGeo.dispose();

        const butterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.042 * S, 0.005 * S, 2, 2.4));
        const butterMesh = markNamedPart(makeMesh('whipped_butter_pat', butterGeo, matButter));
        butterMesh.position.set(L.butterX, L.boardH + 0.011 * S, L.butterZ);
        butterMesh.rotation.y = 0.28;
        boardGroup.add(butterMesh);
        butterGeo.dispose();

        const herbSprigGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.95, seed: 7 });
        const herbSprig = makeMesh('butter_herb_garnish', herbSprigGeo, matHerb);
        herbSprig.position.set(L.butterX + 0.004 * S, L.boardH + 0.024 * S, L.butterZ - 0.002 * S);
        herbSprig.rotation.y = -0.35;
        boardGroup.add(herbSprig);
        herbSprigGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.pretzelOffX, L.baseY + L.rBelly * 1.15, L.pretzelOffZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pretzel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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