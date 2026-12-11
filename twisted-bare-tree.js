// Asset: twisted_bare_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi twisted bare deadwood tree with 1.6x flared roots, multi-tier gnarled boughs, stone rune marker, and optional hanging iron lantern + bioluminescent shelf mushrooms.

export const meta = {
    id: 'twisted_bare_tree',
    name: 'Twisted Bare Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_tree', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'bare_tree', 'twisted', 'deadwood', 'nature', 'spooky', 'winter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charred_ash', options: ['charred_ash', 'frost_birch', 'bog_cypress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.2, step: 0.4 },
        twistSeverity: { type: 'number', group: 'proportion', default: 1.0, min: 0.4, max: 1.5, step: 0.1 },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Charred Lantern Tree', values: { colorway: 'charred_ash', accentColor: '', trunkHeight: 4.8, twistSeverity: 1.0, hasLanternAndMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Winter Sapling', values: { colorway: 'frost_birch', accentColor: '', trunkHeight: 3.6, twistSeverity: 0.5, hasLanternAndMushrooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Bog Elder', values: { colorway: 'bog_cypress', accentColor: '', trunkHeight: 6.2, twistSeverity: 1.4, hasLanternAndMushrooms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectral Wisp Tree', values: { colorway: 'charred_ash', accentColor: '#00E5FF', trunkHeight: 5.2, twistSeverity: 1.2, hasLanternAndMushrooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gnarled Bare Husk', values: { colorway: 'bog_cypress', accentColor: '#FF9E2C', trunkHeight: 5.6, twistSeverity: 1.5, hasLanternAndMushrooms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_rune_boulder', 'wrought_iron_lantern_post', 'gnarled_hollow_stump', 'misty_swamp_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charred_ash', 'frost_birch', 'bog_cypress'], 'charred_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.2, 4.8);
    const twistSeverity = clamp(options.twistSeverity, 0.4, 1.5, 1.0);
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, twistSeverity, hasLanternAndMushrooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        charred_ash: {
            bark: '#4D423A', barkDark: '#302823', stone: '#737B87', earth: '#4E5741',
            shroom: '#C95B48', tuft: '#6B7448', tuftBase: '#3D442B', tuftTip: '#9BA068',
            glow: '#FF9E2C', decalBg: '#4E5662', decalPri: '#E6B84C'
        },
        frost_birch: {
            bark: '#A8A6A2', barkDark: '#595A5E', stone: '#8B95A3', earth: '#6D7B82',
            shroom: '#5898B8', tuft: '#8D9CA6', tuftBase: '#5C6973', tuftTip: '#D6E4EC',
            glow: '#00E5FF', decalBg: '#677485', decalPri: '#CFE8F5'
        },
        bog_cypress: {
            bark: '#624A38', barkDark: '#3E2D20', stone: '#68736E', earth: '#48603C',
            shroom: '#D48A3B', tuft: '#5C7C42', tuftBase: '#334824', tuftTip: '#8CAE64',
            glow: '#7CE84A', decalBg: '#46544D', decalPri: '#B6D97C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.charred_ash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const trunkH = trunkHeight * S;
    const L = strictLayout({
        S,
        trunkH,
        twistSeverity,
        rPlinth: 1.72 * S,
        plinthH: 0.24 * S,
        rTrunkBase: 0.44 * S,
        rTrunkMid: 0.28 * S,
        rTrunkTop: 0.16 * S,
        leanX: 0.26 * twistSeverity * S,
        leanZ: 0.14 * twistSeverity * S,
        boughSpan: (1.55 + 0.18 * (trunkHeight - 3.6)) * S,
        rLantern: 0.16 * S,
        lanternH: 0.34 * S
    });

    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm', aoBottom: 0.54, weathering: roleProfile.weatheringPreset
    });
    const matBarkDark = makeMat('mat_tree_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.90, metalness: 0.02, microKind: 'bark', aoMode: 'warm', aoBottom: 0.48
    });
    const matStone = makeMat('mat_tree_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm', aoBottom: 0.60
    });
    const matEarth = makeMat('mat_tree_earth_moss', 'primary_surface', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.52
    });
    const matIron = makeMat('mat_tree_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matShroom = makeMat('mat_tree_mushroom', 'secondary_trim', {
        color: pal.shroom, roughness: 0.36, metalness: 0.04, aoMode: 'warm', aoBottom: 0.65
    });
    const matGlass = makeMat('mat_tree_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tree_emissive_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTuft = makeMat('mat_tree_ground_tuft', 'cloth_accent', {
        color: pal.tuft,
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.tuftBase, tipColor: pal.tuftTip }),
        alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charred_ash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_bark_dark) matByName.mat_tree_bark_dark.color.set(p.barkDark);
        if (matByName.mat_tree_plinth_stone) matByName.mat_tree_plinth_stone.color.set(p.stone);
        if (matByName.mat_tree_earth_moss) matByName.mat_tree_earth_moss.color.set(p.earth);
        if (matByName.mat_tree_mushroom) matByName.mat_tree_mushroom.color.set(p.shroom);
        if (matByName.mat_tree_ground_tuft) matByName.mat_tree_ground_tuft.color.set(p.tuft);
        if (matByName.mat_tree_emissive_core) {
            matByName.mat_tree_emissive_core.color.set(g);
            setDayEmissive(matByName.mat_tree_emissive_core, g, 0.24);
            setNightEmissive(matByName.mat_tree_emissive_core, g, 1.55);
        }
    });

    const evalTrunkPoint = (t) => {
        const y = L.plinthH * 0.72 + t * L.trunkH;
        const swirl = t * Math.PI * 1.15 * L.twistSeverity;
        const bendAmp = Math.sin(t * Math.PI) * 0.28 * L.twistSeverity * S;
        const x = Math.sin(swirl) * bendAmp + t * t * L.leanX;
        const z = (Math.cos(swirl) - 1) * 0.14 * L.twistSeverity * S + t * L.leanZ;
        return [x, y, z];
    };

    const evalTrunkRadius = (t) => {
        const flare = Math.pow(Math.max(0, 1 - t * 3.8), 2.1) * 0.24 * S;
        return L.rTrunkBase * (1 - t) + L.rTrunkTop * t + flare;
    };

    const plinthGroup = makeGroup('plinth_group');
    animGroup.add(plinthGroup);

    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.26],
        [L.rPlinth * 0.96, L.plinthH * 0.84],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('tree_plinth_base', makeLatheProfile(plinthProfile, lodSeg(24, 14)), matStone));
    plinthGroup.add(plinthMesh);

    const collarProfile = [
        [0, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.84, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.80, L.plinthH + 0.05 * S],
        [0, L.plinthH + 0.05 * S]
    ];
    const plinthCollar = makeMesh('tree_plinth_collar', makeLatheProfile(collarProfile, lodSeg(20, 12)), matEarth);
    plinthGroup.add(plinthCollar);

    const moundMesh = markNamedPart(makeMesh(
        'tree_earth_mound',
        makeSmoothBlob(L.rPlinth * 0.78, { wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 8), amp: 0.09, freq: 2.3, scaleX: 1.0, scaleY: 0.30, scaleZ: 0.96, seed: 11 }),
        matEarth
    ));
    moundMesh.position.set(0, L.plinthH + 0.08 * S, 0);
    plinthGroup.add(moundMesh);

    const trunkGroup = makeGroup('trunk_group');
    animGroup.add(trunkGroup);

    const trunkPts = [];
    const trunkRads = [];
    const trunkSteps = 10;
    for (let i = 0; i <= trunkSteps; i++) {
        const t = i / trunkSteps;
        trunkPts.push(evalTrunkPoint(t));
        trunkRads.push(evalTrunkRadius(t));
    }
    const trunkMesh = markNamedPart(makeMesh(
        'twisted_trunk_main',
        makeTaperedTube(trunkPts, trunkRads, lodSeg(20, 12), lodSeg(10, 7), {
            profile: 'round', twistDeg: 145 * L.twistSeverity, ridge: 0.09, capEnds: true
        }),
        matBark
    ));
    trunkGroup.add(trunkMesh);

    for (let ri = 0; ri < 2; ri++) {
        const ribPts = [];
        const ribRads = [];
        const phase = ri * Math.PI + 0.35;
        for (let k = 0; k <= 9; k++) {
            const t = 0.04 + (k / 9) * 0.78;
            const c = evalTrunkPoint(t);
            const rHost = evalTrunkRadius(t) * 0.86;
            const ang = phase + t * Math.PI * 1.65 * L.twistSeverity;
            ribPts.push([c[0] + Math.cos(ang) * rHost, c[1], c[2] + Math.sin(ang) * rHost]);
            ribRads.push((0.085 - t * 0.045) * S);
        }
        const rib = makeMesh(
            `bark_spiral_rib_${ri + 1}`,
            makeTaperedTube(ribPts, ribRads, lodSeg(14, 10), lodSeg(6, 5), { profile: 'round', capEnds: true }),
            matBarkDark
        );
        trunkGroup.add(rib);
    }

    const rootCount = 5;
    for (let i = 0; i < rootCount; i++) {
        const ang = (i / rootCount) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.22;
        const reach = (1.08 + rand() * 0.28) * S;
        const maxReach = L.rPlinth * 0.78;
        const rOut = Math.min(reach, maxReach);
        const startT = 0.14 + (i % 2) * 0.05;
        const p0 = evalTrunkPoint(startT);
        const rStart = evalTrunkRadius(startT) * 0.45;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const swirlA = ang + 0.28 * L.twistSeverity;
        const rootPts = [
            [p0[0] + cosA * rStart * 0.3, p0[1] + 0.08 * S, p0[2] + sinA * rStart * 0.3],
            [p0[0] + cosA * rOut * 0.36, L.plinthH + 0.44 * S, p0[2] + sinA * rOut * 0.36],
            [Math.cos(swirlA) * rOut * 0.74, L.plinthH + 0.20 * S, Math.sin(swirlA) * rOut * 0.74],
            [Math.cos(swirlA + 0.12) * rOut, L.plinthH + 0.03 * S, Math.sin(swirlA + 0.12) * rOut]
        ];
        const rootRads = [0.22 * S, 0.15 * S, 0.095 * S, 0.045 * S];
        const rootMesh = makeMesh(
            `root_buttress_${i + 1}`,
            makeTaperedTube(rootPts, rootRads, lodSeg(11, 8), lodSeg(7, 5), { profile: 'round', twistDeg: 35 * L.twistSeverity, capEnds: true }),
            matBark
        );
        trunkGroup.add(rootMesh);
    }

    const hollowT = 0.34;
    const hollowC = evalTrunkPoint(hollowT);
    const rHollowHost = evalTrunkRadius(hollowT);
    const hollowAng = 0.28;
    const hx = hollowC[0] + Math.sin(hollowAng) * (rHollowHost - 0.03 * S);
    const hz = hollowC[2] + Math.cos(hollowAng) * (rHollowHost - 0.03 * S);
    const hollowRim = markNamedPart(makeMesh(
        'trunk_hollow_rim',
        makeLatheProfile([
            [0.09 * S, -0.05 * S], [0.16 * S, -0.04 * S], [0.17 * S, 0.03 * S],
            [0.12 * S, 0.06 * S], [0.09 * S, 0.02 * S], [0.09 * S, -0.05 * S]
        ], lodSeg(12, 8), [0.88, 1.0, 1.24]),
        matBarkDark
    ));
    hollowRim.position.set(hx, hollowC[1], hz);
    hollowRim.rotation.set(Math.PI * 0.5, 0, -hollowAng);
    trunkGroup.add(hollowRim);

    const hollowCore = makeMesh('trunk_hollow_core', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.35, scaleZ: 0.55 }), matGlow, false);
    hollowCore.position.set(hx + Math.sin(hollowAng) * 0.015 * S, hollowC[1], hz + Math.cos(hollowAng) * 0.015 * S);
    hollowCore.rotation.y = hollowAng;
    trunkGroup.add(hollowCore);

    const crownGroup = makeGroup('crown_branches_group');
    animGroup.add(crownGroup);

    const boughSpecs = [
        { t: 0.68, az: 0.48, span: L.boughSpan * 1.18, rise: 0.92 * S, r0: 0.145 * S, droop: -0.14 * S, isLanternBough: true },
        { t: 0.78, az: 2.05, span: L.boughSpan * 1.02, rise: 1.28 * S, r0: 0.135 * S, droop: 0.18 * S, isLanternBough: false },
        { t: 0.86, az: 3.45, span: L.boughSpan * 0.94, rise: 1.36 * S, r0: 0.125 * S, droop: 0.22 * S, isLanternBough: false },
        { t: 0.92, az: 4.88, span: L.boughSpan * 1.06, rise: 1.15 * S, r0: 0.120 * S, droop: 0.10 * S, isLanternBough: false },
        { t: 0.98, az: 1.22, span: L.boughSpan * 0.76, rise: 1.54 * S, r0: 0.115 * S, droop: 0.28 * S, isLanternBough: false }
    ];

    let lanternHookPos = [L.leanX + 1.15 * S, L.plinthH + L.trunkH * 0.85, 0.65 * S];
    let canopyPerchPos = [L.leanX, L.plinthH + L.trunkH + 0.9 * S, L.leanZ];

    for (let bi = 0; bi < boughSpecs.length; bi++) {
        const spec = boughSpecs[bi];
        const origin = evalTrunkPoint(spec.t);
        const dirX = Math.sin(spec.az);
        const dirZ = Math.cos(spec.az);
        const perpX = Math.cos(spec.az);
        const perpZ = -Math.sin(spec.az);
        const crook = (bi % 2 === 0 ? 1 : -1) * 0.34 * L.twistSeverity * S;

        const p0 = [origin[0] - dirX * 0.06 * S, origin[1] - 0.04 * S, origin[2] - dirZ * 0.06 * S];
        const p1 = [origin[0] + dirX * spec.span * 0.34 + perpX * crook * 0.55, origin[1] + spec.rise * 0.42, origin[2] + dirZ * spec.span * 0.34 + perpZ * crook * 0.55];
        const p2 = [origin[0] + dirX * spec.span * 0.72 - perpX * crook * 0.40, origin[1] + spec.rise * 0.78 + spec.droop * 0.4, origin[2] + dirZ * spec.span * 0.72 - perpZ * crook * 0.40];
        const p3 = [origin[0] + dirX * spec.span + perpX * crook * 0.28, origin[1] + spec.rise + spec.droop, origin[2] + dirZ * spec.span + perpZ * crook * 0.28];

        const boughMesh = markNamedPart(makeMesh(
            `bough_primary_${bi + 1}`,
            makeTaperedTube([p0, p1, p2, p3], [spec.r0, spec.r0 * 0.72, spec.r0 * 0.44, 0.026 * S], lodSeg(12, 8), lodSeg(7, 5), {
                profile: 'round', twistDeg: 75 * L.twistSeverity, capEnds: true
            }),
            matBark
        ));
        crownGroup.add(boughMesh);

        if (spec.isLanternBough) {
            lanternHookPos = [p2[0], p2[1] - spec.r0 * 0.38, p2[2]];
        }
        if (bi === 1) {
            canopyPerchPos = [p2[0], p2[1] + spec.r0 * 0.46, p2[2]];
        }

        for (let si = 0; si < 2; si++) {
            const forkBase = si === 0 ? p1 : p2;
            const sideSign = si === 0 ? 1 : -1;
            const subAz = spec.az + sideSign * (0.52 + rand() * 0.28);
            const subSpan = spec.span * (si === 0 ? 0.48 : 0.38);
            const subRise = (0.48 + rand() * 0.36) * S;
            const sdx = Math.sin(subAz);
            const sdz = Math.cos(subAz);
            const sp0 = [forkBase[0] - sdx * 0.03 * S, forkBase[1] - 0.02 * S, forkBase[2] - sdz * 0.03 * S];
            const sp1 = [forkBase[0] + sdx * subSpan * 0.52, forkBase[1] + subRise * 0.46, forkBase[2] + sdz * subSpan * 0.52];
            const sp2 = [forkBase[0] + sdx * subSpan, forkBase[1] + subRise, forkBase[2] + sdz * subSpan];
            const rSub0 = spec.r0 * (si === 0 ? 0.52 : 0.36);

            const subBranch = makeMesh(
                `branch_secondary_${bi * 2 + si + 1}`,
                makeTaperedTube([sp0, sp1, sp2], [rSub0, rSub0 * 0.56, 0.016 * S], lodSeg(8, 6), lodSeg(6, 5), { profile: 'round', capEnds: true }),
                matBark
            );
            crownGroup.add(subBranch);

            if (bi < 4) {
                const twigAz = subAz - sideSign * (0.44 + rand() * 0.25);
                const twigLen = (0.36 + rand() * 0.22) * S;
                const tp0 = [sp1[0], sp1[1], sp1[2]];
                const tp1 = [sp1[0] + Math.sin(twigAz) * twigLen * 0.55, sp1[1] + twigLen * 0.42, sp1[2] + Math.cos(twigAz) * twigLen * 0.55];
                const tp2 = [sp1[0] + Math.sin(twigAz) * twigLen, sp1[1] + twigLen * 0.92, sp1[2] + Math.cos(twigAz) * twigLen];
                const twig = makeMesh(
                    `twig_tertiary_${bi * 2 + si + 1}`,
                    makeTaperedTube([tp0, tp1, tp2], [0.028 * S, 0.018 * S, 0.008 * S], 6, 5, { profile: 'round', capEnds: true }),
                    matBarkDark
                );
                crownGroup.add(twig);
            }
        }
    }

    for (let si = 0; si < 2; si++) {
        const snagT = si === 0 ? 0.46 : 0.58;
        const sc = evalTrunkPoint(snagT);
        const sAz = si === 0 ? -2.35 : -0.82;
        const sLen = (0.42 + si * 0.14) * S;
        const snagPts = [
            [sc[0], sc[1], sc[2]],
            [sc[0] + Math.sin(sAz) * sLen * 0.6, sc[1] + 0.14 * S, sc[2] + Math.cos(sAz) * sLen * 0.6],
            [sc[0] + Math.sin(sAz) * sLen, sc[1] + 0.26 * S, sc[2] + Math.cos(sAz) * sLen]
        ];
        const snag = makeMesh(
            `snag_stub_${si + 1}`,
            makeTaperedTube(snagPts, [0.095 * S, 0.068 * S, 0.035 * S], 6, 6, { profile: 'round', capEnds: true }),
            matBarkDark
        );
        trunkGroup.add(snag);
    }

    const stoneMarker = markNamedPart(makeMesh(
        'plinth_rune_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.68 * S, 0.22 * S, 0.04 * S, 2, 2.45, 0.84)),
        matStone
    ));
    const markerX = -0.86 * S;
    const markerZ = 0.78 * S;
    stoneMarker.position.set(markerX, L.plinthH + 0.34 * S, markerZ);
    stoneMarker.rotation.set(-0.05, 0.36, 0.04);
    plinthGroup.add(stoneMarker);

    const ironPin = makeMesh('rune_stone_iron_pin', makeRoundedBox(0.14 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.5), matIron);
    ironPin.position.set(markerX, L.plinthH + 0.64 * S, markerZ);
    ironPin.rotation.set(-0.05, 0.36, 0.04);
    plinthGroup.add(ironPin);

    const runeDecalMat = makeCanvasDecal('mat_tree_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.decalBg, primaryColor: pal.decalPri, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('plinth_rune_plaque', stoneMarker, runeDecalMat, [0.30 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: plinthGroup
    });

    const fallenLog = makeMesh(
        'fallen_deadwood_log',
        makeTaperedTube([[0.58 * S, L.plinthH + 0.08 * S, -0.82 * S], [0.92 * S, L.plinthH + 0.10 * S, -0.44 * S], [1.14 * S, L.plinthH + 0.07 * S, -0.10 * S]], [0.095 * S, 0.082 * S, 0.052 * S], 8, 6, { profile: 'round', capEnds: true }),
        matBarkDark
    );
    plinthGroup.add(fallenLog);

    for (const [ti, tx, tz, rotY] of [
        [1, 0.72 * S, 0.88 * S, 0.4],
        [2, -0.96 * S, -0.58 * S, 1.9],
        [3, 0.18 * S, -1.04 * S, 3.1]
    ]) {
        const tuft = makeGroundFoliageClump(`ground_tuft_${ti}`, matTuft, { blades: 6, width: 0.24 * S, height: 0.32 * S, tiltDeg: 26 });
        tuft.position.set(tx, L.plinthH + 0.03 * S, tz);
        tuft.rotation.y = rotY;
        plinthGroup.add(tuft);
    }

    if (hasLanternAndMushrooms) {
        const lhx = lanternHookPos[0];
        const lhy = lanternHookPos[1];
        const lhz = lanternHookPos[2];
        const chainLen = 0.46 * S;
        const lanTopY = lhy - chainLen;

        const hookCollar = makeMesh('lantern_bough_collar', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5), matIron);
        hookCollar.position.set(lhx, lhy + 0.02 * S, lhz);
        crownGroup.add(hookCollar);

        makeStrutBetween('lantern_chain_rod', [lhx, lhy, lhz], [lhx, lanTopY, lhz], 0.016 * S, matIron, { parent: crownGroup, embed: 0.02 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.08 * S],
            [L.rLantern * 0.38, 0.14 * S], [0, 0.16 * S]
        ], lodSeg(12, 8));
        const lanCap = markNamedPart(makeMesh('hanging_lantern_cap', capGeo, matIron));
        lanCap.position.set(lhx, lanTopY - 0.14 * S, lhz);
        crownGroup.add(lanCap);

        const lanCenterY = lanTopY - 0.14 * S - L.lanternH * 0.5;
        const lanGlass = markNamedPart(makeMesh('hanging_lantern_glass', makeRoundedBox(L.rLantern * 1.32, L.lanternH, L.rLantern * 1.32, 0.025 * S, 2, 2.4), matGlass, false));
        lanGlass.position.set(lhx, lanCenterY, lhz);
        crownGroup.add(lanGlass);

        const lanCore = makeMesh('hanging_lantern_core', makeSmoothBlob(L.rLantern * 0.44, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.35 }), matGlow, false);
        lanCore.position.set(lhx, lanCenterY, lhz);
        crownGroup.add(lanCore);

        const lanBase = makeMesh('hanging_lantern_base', makeRoundedBox(L.rLantern * 1.62, 0.07 * S, L.rLantern * 1.62, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lhx, lanCenterY - L.lanternH * 0.5 - 0.02 * S, lhz);
        crownGroup.add(lanBase);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = lhx + sx * L.rLantern * 0.72;
                const pz = lhz + sz * L.rLantern * 0.72;
                makeStrutBetween(`lantern_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [px, lanTopY - 0.13 * S, pz], [px, lanCenterY - L.lanternH * 0.5 - 0.01 * S, pz], 0.013 * S, matIron, { parent: crownGroup, embed: 0.015 * S });
            }
        }

        const shroomSpecs = [
            { t: 0.22, az: -1.65, rad: 0.18 * S },
            { t: 0.29, az: -1.98, rad: 0.14 * S },
            { t: 0.42, az: 2.35, rad: 0.16 * S },
            { t: 0.50, az: 2.02, rad: 0.12 * S },
            { t: 0.18, az: 1.05, rad: 0.15 * S }
        ];
        for (let mi = 0; mi < shroomSpecs.length; mi++) {
            const ms = shroomSpecs[mi];
            const mc = evalTrunkPoint(ms.t);
            const rHost = evalTrunkRadius(ms.t);
            const mx = mc[0] + Math.sin(ms.az) * (rHost - 0.02 * S);
            const mz = mc[2] + Math.cos(ms.az) * (rHost - 0.02 * S);
            const cap = makeMesh(
                `shelf_mushroom_cap_${mi + 1}`,
                makeSmoothBlob(ms.rad, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.36, scaleZ: 1.15, seed: 30 + mi }),
                matShroom
            );
            cap.position.set(mx, mc[1], mz);
            cap.rotation.set(0.08, ms.az, 0);
            trunkGroup.add(cap);

            const gill = makeMesh(
                `shelf_mushroom_gill_${mi + 1}`,
                makeSmoothBlob(ms.rad * 0.78, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.18, scaleY: 0.22, scaleZ: 1.05, seed: 40 + mi }),
                matGlow, false
            );
            gill.position.set(mx, mc[1] - ms.rad * 0.18, mz);
            gill.rotation.set(0.08, ms.az, 0);
            trunkGroup.add(gill);
        }

        for (const [bi, bx, bz, rad] of [
            [1, 0.94 * S, 0.42 * S, 0.26 * S],
            [2, -0.52 * S, -0.94 * S, 0.30 * S],
            [3, 0.18 * S, 0.98 * S, 0.21 * S]
        ]) {
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.05, seed: 70 + bi })));
            const boulder = makeMesh(`root_boulder_${bi}`, rockGeo, matStone);
            boulder.position.set(bx, L.plinthH + rad * 0.48, bz);
            boulder.rotation.set(0.06 * bi, bi * 1.1, -0.04 * bi);
            plinthGroup.add(boulder);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('canopy_perch', animGroup, canopyPerchPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('lantern_hook', animGroup, lanternHookPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_tree_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkGroup, { name: 'col_tree_trunk', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(crownGroup, { name: 'col_tree_crown', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}