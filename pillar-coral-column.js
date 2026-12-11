// Asset: pillar_coral_column | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Underwater Reef Diorama — Fluted Pillar Coral Spires, Porous Limestone Base & Bioluminescent Polyps
export const meta = {
    id: 'pillar_coral_column',
    name: 'Pillar Coral Column',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_cover', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'reef', 'underwater', 'ocean', 'nature', 'pillar', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_reef', options: ['sunset_reef', 'turquoise_atoll', 'abyssal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.6, max: 3.2, step: 0.2 },
        columnCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSeaFanAndSponges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Pillar Reef', values: { colorway: 'sunset_reef', accentColor: '', spireHeight: 2.4, columnCount: 5, hasSeaFanAndSponges: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Reef Cluster', values: { colorway: 'sunset_reef', accentColor: '', spireHeight: 1.6, columnCount: 3, hasSeaFanAndSponges: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Atoll Cathedral', values: { colorway: 'turquoise_atoll', accentColor: '', spireHeight: 3.2, columnCount: 7, hasSeaFanAndSponges: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', spireHeight: 2.6, columnCount: 6, hasSeaFanAndSponges: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Spires', values: { colorway: 'turquoise_atoll', accentColor: '#FF8A5B', spireHeight: 2.8, columnCount: 4, hasSeaFanAndSponges: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bioluminescent_anemone_cluster', 'giant_reef_clam_shell', 'sunken_coral_archway', 'stylized_sea_turtle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeImplicitBlob, makeSmoothBlob,
        makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_reef', 'turquoise_atoll', 'abyssal_amethyst'], 'sunset_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.6, 3.2, 2.4);
    const columnCount = clampInt(options.columnCount, 3, 7, 5);
    const hasSeaFanAndSponges = options.hasSeaFanAndSponges !== undefined ? Boolean(options.hasSeaFanAndSponges) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, columnCount, hasSeaFanAndSponges, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_reef: {
            coral: '#EE7B63', trim: '#F6B868', sand: '#E3C996', rock: '#7A868E',
            fan: '#2F8F7D', shell: '#FFF3DF', star: '#E8535E', glow: '#40F0FF'
        },
        turquoise_atoll: {
            coral: '#3BB8A8', trim: '#F49D6E', sand: '#E8D5A8', rock: '#6D7E8A',
            fan: '#D95D82', shell: '#F5F8FA', star: '#F4B942', glow: '#7CFFB2'
        },
        abyssal_amethyst: {
            coral: '#9168CE', trim: '#EC78A8', sand: '#9FA9B8', rock: '#556173',
            fan: '#35A2B5', shell: '#E9E2F5', star: '#FF8A5B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireHeight: spireHeight * S,
        columnCount,
        hasSeaFanAndSponges,
        rPlinth: 1.24 * S,
        plinthH: 0.22 * S,
        rockBaseY: 0.14 * S,
        heroX: -0.08 * S,
        heroZ: -0.05 * S,
        heroH: spireHeight * S,
        rHeroBase: 0.30 * S,
        heroBaseY: 0.26 * S,
        heroTopY: 0.26 * S + spireHeight * S
    });

    const matSand = makeMat('mat_coral_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCoral = makeMat('mat_coral_pillar', 'organic_skin', {
        color: pal.coral, roughness: 0.46, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_coral_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
    });
    const matFan = makeMat('mat_sea_fan', 'cloth_accent', {
        color: pal.fan, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_reef_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.16, metalness: 0.18, surfaceFinish: 'glossy'
    });
    const matStar = makeMat('mat_reef_starfish', 'secondary_trim', {
        color: pal.star, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_biolum_polyp', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coral_sand) matByName.mat_coral_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_coral_pillar) matByName.mat_coral_pillar.color.set(p.coral);
        if (matByName.mat_coral_trim) matByName.mat_coral_trim.color.set(p.trim);
        if (matByName.mat_sea_fan) matByName.mat_sea_fan.color.set(p.fan);
        if (matByName.mat_reef_shell) matByName.mat_reef_shell.color.set(p.shell);
        if (matByName.mat_reef_starfish) matByName.mat_reef_starfish.color.set(p.star);
        if (matByName.mat_biolum_polyp) {
            matByName.mat_biolum_polyp.color.set(g);
            setDayEmissive(matByName.mat_biolum_polyp, g, 0.22);
            setNightEmissive(matByName.mat_biolum_polyp, g, 1.55);
        }
    });

    const plinthPts = [
        [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.98, 0.13 * S], [L.rPlinth * 0.86, L.plinthH * 0.88],
        [L.rPlinth * 0.56, L.plinthH], [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('reef_sand_plinth', makeLatheProfile(plinthPts, lodSeg(22, 14), [1.04, 1.0, 0.96]), matSand));
    animGroup.add(plinthMesh);

    const rockPrims = [
        { op: 'add', pos: [0, 0.20 * S, 0], r: [L.rPlinth * 0.58, 0.22 * S, L.rPlinth * 0.54] },
        { op: 'add', pos: [-0.36 * S, 0.25 * S, 0.16 * S], r: [0.34 * S, 0.24 * S, 0.30 * S] },
        { op: 'add', pos: [0.38 * S, 0.22 * S, -0.14 * S], r: [0.32 * S, 0.21 * S, 0.30 * S] },
        { op: 'add', pos: [0.08 * S, 0.28 * S, -0.30 * S], r: [0.30 * S, 0.24 * S, 0.28 * S] },
        { op: 'add', pos: [-0.12 * S, 0.19 * S, 0.36 * S], r: [0.28 * S, 0.18 * S, 0.24 * S] },
        { op: 'sub', pos: [-0.24 * S, 0.24 * S, 0.42 * S], r: 0.14 * S },
        { op: 'sub', pos: [0.36 * S, 0.22 * S, 0.24 * S], r: 0.12 * S },
        { op: 'sub', pos: [-0.14 * S, 0.26 * S, -0.44 * S], r: 0.13 * S }
    ];
    const rockGeo = makeImplicitBlob(rockPrims, { resolution: 20, blend: 0.16 * S, noiseAmp: 0.024 * S, noiseFreq: 3.4, creaseAO: 0.26, seed: 37 });
    const rockMesh = markNamedPart(makeMesh('reef_limestone_base', rockGeo, matRock));
    rockMesh.position.set(0, L.rockBaseY, 0);
    animGroup.add(rockMesh);

    const buildCoralPillarGeo = (height, rBase, phase) => {
        const pts = [[0, 0], [rBase * 1.14, 0.02 * height]];
        const steps = 9;
        for (let k = 1; k <= steps; k++) {
            const t = k / steps;
            const y = t * height * 0.90;
            const swell = 1.0 + 0.09 * Math.sin(t * Math.PI * 3.2 + phase) - 0.24 * t;
            pts.push([Math.max(0.04 * S, rBase * swell), y]);
        }
        const rTop = rBase * 0.74;
        pts.push([rTop * 0.84, height * 0.945], [rTop * 0.50, height * 0.985], [0, height]);
        return makeLatheProfile(pts, lodSeg(14, 10), [1.0, 1.0, 0.95]);
    };

    const heroGeo = buildCoralPillarGeo(L.heroH, L.rHeroBase, 0.4);
    const heroCol = markNamedPart(makeMesh('coral_pillar_hero', heroGeo, matCoral));
    heroCol.position.set(L.heroX, L.heroBaseY, L.heroZ);
    heroCol.rotation.set(0.03, 0.25, -0.035);
    animGroup.add(heroCol);

    const evalHeroR = (y, t) => L.rHeroBase * (1.0 + 0.09 * Math.sin(t * Math.PI * 3.2 + 0.4) - 0.24 * t);
    const ridgeRibbonGeo = wrapRibbonOnSurface(evalHeroR, 0.18 * L.heroH, 0.82 * L.heroH, {
        turns: 1.75, samples: 28, thickness: 0.036 * S, width: 0.075 * S, embed: 0.016 * S, startDeg: 25, profile: 'round'
    });
    const heroRidge = markNamedPart(makeMesh('coral_hero_polyp_ridge', ridgeRibbonGeo, matTrim));
    heroRidge.position.copy(heroCol.position);
    heroRidge.rotation.copy(heroCol.rotation);
    animGroup.add(heroRidge);

    const columnSpecs = [
        { x: 0.34, z: 0.14, hRatio: 0.78, rRatio: 0.78, rx: 0.05, rz: -0.07, phase: 1.3 },
        { x: -0.40, z: 0.16, hRatio: 0.66, rRatio: 0.72, rx: 0.06, rz: 0.08, phase: 2.1 },
        { x: 0.18, z: -0.34, hRatio: 0.84, rRatio: 0.80, rx: -0.06, rz: -0.05, phase: 3.0 },
        { x: -0.32, z: -0.28, hRatio: 0.56, rRatio: 0.66, rx: -0.07, rz: 0.07, phase: 4.1 },
        { x: 0.48, z: -0.18, hRatio: 0.50, rRatio: 0.62, rx: -0.04, rz: -0.10, phase: 5.0 },
        { x: -0.06, z: 0.38, hRatio: 0.46, rRatio: 0.60, rx: 0.09, rz: 0.02, phase: 0.9 }
    ];

    const satCount = L.columnCount - 1;
    const crownAnchors = [{ x: L.heroX, y: L.heroBaseY + L.heroH * 0.96, z: L.heroZ, r: L.rHeroBase * 0.65 }];

    for (let i = 0; i < satCount; i++) {
        const sp = columnSpecs[i];
        const colH = L.heroH * sp.hRatio;
        const rCol = L.rHeroBase * sp.rRatio;
        const colGeo = buildCoralPillarGeo(colH, rCol, sp.phase);
        const colMat = i % 2 === 1 ? matTrim : matCoral;
        const colMesh = markNamedPart(makeMesh(`coral_pillar_${i + 1}`, colGeo, colMat));
        colMesh.position.set(sp.x * S, L.heroBaseY - 0.04 * S, sp.z * S);
        colMesh.rotation.set(sp.rx + (rand() - 0.5) * 0.03, rand() * Math.PI * 2, sp.rz + (rand() - 0.5) * 0.03);
        animGroup.add(colMesh);
        crownAnchors.push({ x: sp.x * S, y: L.heroBaseY - 0.04 * S + colH * 0.95, z: sp.z * S, r: rCol * 0.62 });
    }

    const budGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 12 });
    const glowBudGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: 19 });
    for (let i = 0; i < crownAnchors.length; i++) {
        const c = crownAnchors[i];
        const tipGlow = makeMesh(`coral_crown_biolum_${i + 1}`, glowBudGeo, matGlow, false);
        tipGlow.position.set(c.x, c.y + 0.015 * S, c.z);
        animGroup.add(tipGlow);

        for (let b = 0; b < 2; b++) {
            const ang = i * 1.9 + b * 2.7;
            const bx = c.x + Math.cos(ang) * (c.r * 0.85);
            const bz = c.z + Math.sin(ang) * (c.r * 0.85);
            const by = c.y - (0.18 + b * 0.24) * S;
            if (by > L.plinthH + 0.25 * S) {
                const bud = makeMesh(`coral_polyp_bud_${i + 1}_${b + 1}`, budGeo, b === 0 ? matTrim : matCoral);
                bud.position.set(bx, by, bz);
                animGroup.add(bud);
            }
        }
    }
    budGeo.dispose();
    glowBudGeo.dispose();

    const clamShellPts = [[-0.22 * S, 0], [-0.16 * S, 0.16 * S], [0, 0.22 * S], [0.16 * S, 0.16 * S], [0.22 * S, 0], [0.12 * S, -0.04 * S], [-0.12 * S, -0.04 * S]];
    const clamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clamShellPts, 0.06 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const clamLower = markNamedPart(makeMesh('reef_clam_lower', clamGeo, matShell));
    clamLower.position.set(0.56 * S, L.plinthH + 0.04 * S, 0.44 * S);
    clamLower.rotation.set(1.22, -0.45, 0.08);
    const clamUpper = makeMesh('reef_clam_upper', clamGeo, matShell);
    clamUpper.position.set(0.58 * S, L.plinthH + 0.14 * S, 0.36 * S);
    clamUpper.rotation.set(0.32, -0.45, 0.08);
    const pearl = markNamedPart(makeMesh('reef_clam_pearl', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.03, seed: 5 }), matGlow, false));
    pearl.position.set(0.55 * S, L.plinthH + 0.09 * S, 0.42 * S);
    animGroup.add(clamLower, clamUpper, pearl);
    clamGeo.dispose();

    const starPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const rStar = k % 2 === 0 ? 0.18 * S : 0.075 * S;
        starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.042 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 });
    const starfish = markNamedPart(makeMesh('reef_starfish', starGeo, matStar));
    starfish.position.set(-0.56 * S, L.plinthH + 0.025 * S, 0.48 * S);
    starfish.rotation.set(0.18, 0.65, -0.14);
    animGroup.add(starfish);

    const pebbleGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.05, seed: 71 });
    for (const [pi, px, pz, ps] of [
        [1, -0.78 * S, 0.12 * S, 1.15],
        [2, 0.76 * S, -0.26 * S, 0.95],
        [3, -0.22 * S, -0.76 * S, 1.05],
        [4, 0.24 * S, 0.74 * S, 0.85]
    ]) {
        const peb = makeMesh(`reef_pebble_${pi}`, pebbleGeo, pi % 2 === 0 ? matRock : matSand);
        peb.position.set(px, L.plinthH * 0.88, pz);
        peb.scale.setScalar(ps);
        peb.rotation.y = pi * 1.4;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const kelpBaseCoords = [
        { x: -0.66 * S, z: -0.26 * S, h: 0.78 * S, leanX: -0.18 * S, leanZ: -0.08 * S },
        { x: -0.58 * S, z: -0.36 * S, h: 0.56 * S, leanX: -0.12 * S, leanZ: -0.14 * S },
        { x: 0.62 * S, z: -0.42 * S, h: 0.64 * S, leanX: 0.16 * S, leanZ: -0.10 * S }
    ];
    for (const [ki, kb] of kelpBaseCoords.entries()) {
        const kPts = [
            [kb.x, L.plinthH - 0.04 * S, kb.z],
            [kb.x + kb.leanX * 0.35, L.plinthH + kb.h * 0.36, kb.z + kb.leanZ * 0.35],
            [kb.x + kb.leanX * 0.75 + 0.04 * S, L.plinthH + kb.h * 0.72, kb.z + kb.leanZ * 0.70],
            [kb.x + kb.leanX, L.plinthH + kb.h, kb.z + kb.leanZ]
        ];
        const kGeo = makeTaperedTube(kPts, [0.042 * S, 0.052 * S, 0.036 * S, 0.010 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`reef_kelp_blade_${ki + 1}`, kGeo, matFan));
    }

    if (L.hasSeaFanAndSponges) {
        const fanBaseX = -0.58 * S, fanBaseZ = -0.02 * S, fanBaseY = L.plinthH + 0.10 * S;
        const fanBranches = [
            [
                [fanBaseX, fanBaseY, fanBaseZ],
                [fanBaseX - 0.16 * S, fanBaseY + 0.46 * S, fanBaseZ + 0.04 * S],
                [fanBaseX - 0.28 * S, fanBaseY + 0.92 * S, fanBaseZ + 0.08 * S],
                [fanBaseX - 0.18 * S, fanBaseY + 1.32 * S, fanBaseZ + 0.05 * S]
            ],
            [
                [fanBaseX - 0.14 * S, fanBaseY + 0.42 * S, fanBaseZ + 0.04 * S],
                [fanBaseX - 0.38 * S, fanBaseY + 0.72 * S, fanBaseZ - 0.08 * S],
                [fanBaseX - 0.48 * S, fanBaseY + 1.06 * S, fanBaseZ - 0.14 * S]
            ],
            [
                [fanBaseX - 0.22 * S, fanBaseY + 0.68 * S, fanBaseZ + 0.06 * S],
                [fanBaseX - 0.06 * S, fanBaseY + 1.04 * S, fanBaseZ + 0.18 * S],
                [fanBaseX + 0.06 * S, fanBaseY + 1.36 * S, fanBaseZ + 0.22 * S]
            ]
        ];
        for (const [fi, pts] of fanBranches.entries()) {
            const fGeo = makeTaperedTube(pts, [0.055 * S, 0.038 * S, 0.024 * S, 0.012 * S].slice(0, pts.length), 10, 7, { profile: 'round' });
            const fMesh = makeMesh(`coral_sea_fan_${fi + 1}`, fGeo, matFan);
            if (fi === 0) markNamedPart(fMesh);
            animGroup.add(fMesh);
        }

        const buildSpongeGeo = (h, rOuter) => makeLatheProfile([
            [0, 0], [rOuter * 1.12, 0.04 * h], [rOuter * 0.96, 0.45 * h],
            [rOuter * 1.04, 0.88 * h], [rOuter * 0.88, h],
            [rOuter * 0.54, h * 0.96], [rOuter * 0.42, h * 0.68], [0, h * 0.62]
        ], lodSeg(12, 8));

        const spongeSpecs = [
            { x: 0.64 * S, z: 0.06 * S, h: 0.62 * S, rSponge: 0.12 * S, rx: 0.08, rz: -0.16 },
            { x: 0.52 * S, z: -0.12 * S, h: 0.44 * S, rSponge: 0.095 * S, rx: -0.10, rz: -0.12 },
            { x: 0.72 * S, z: -0.06 * S, h: 0.34 * S, rSponge: 0.085 * S, rx: 0.05, rz: -0.22 }
        ];
        for (const [si, sp] of spongeSpecs.entries()) {
            const spMesh = makeMesh(`tube_sponge_${si + 1}`, buildSpongeGeo(sp.h, sp.rSponge), matTrim);
            if (si === 0) markNamedPart(spMesh);
            spMesh.position.set(sp.x, L.plinthH + 0.02 * S, sp.z);
            spMesh.rotation.set(sp.rx, si * 1.2, sp.rz);
            animGroup.add(spMesh);
        }

        const shelfGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.45, scaleY: 0.24, scaleZ: 1.15, seed: 88 });
        for (const [li, lx, ly, lz, rotY] of [
            [1, L.heroX + 0.18 * S, L.heroBaseY + L.heroH * 0.44, L.heroZ + 0.14 * S, 0.4],
            [2, L.heroX - 0.16 * S, L.heroBaseY + L.heroH * 0.62, L.heroZ - 0.12 * S, -2.3]
        ]) {
            const shelf = makeMesh(`coral_shelf_ledge_${li}`, shelfGeo, matCoral);
            shelf.position.set(lx, ly, lz);
            shelf.rotation.set(0.08, rotY, -0.06);
            animGroup.add(shelf);
        }
        shelfGeo.dispose();

        const anemBase = makeMesh('anemone_bulb_base', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 63 }), matStar);
        anemBase.position.set(-0.22 * S, L.plinthH + 0.16 * S, 0.56 * S);
        animGroup.add(anemBase);
        for (let t = 0; t < 5; t++) {
            const ang = (t / 5) * Math.PI * 2 + 0.3;
            const tx = -0.22 * S + Math.cos(ang) * 0.09 * S;
            const tz = 0.56 * S + Math.sin(ang) * 0.09 * S;
            const tGeo = makeTaperedTube([
                [tx, L.plinthH + 0.18 * S, tz],
                [tx + Math.cos(ang) * 0.07 * S, L.plinthH + 0.30 * S, tz + Math.sin(ang) * 0.07 * S],
                [tx + Math.cos(ang) * 0.10 * S, L.plinthH + 0.38 * S, tz + Math.sin(ang) * 0.10 * S]
            ], [0.026 * S, 0.020 * S, 0.018 * S], 6, 6);
            animGroup.add(makeMesh(`anemone_tentacle_${t + 1}`, tGeo, t % 2 === 0 ? matGlow : matStar, false));
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.heroX, L.heroTopY, L.heroZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_coral_column_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_coral_spires',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.heroBaseY + L.heroH * 0.46, 0],
        radius: L.rPlinth * 0.52,
        height: L.heroH * 0.90,
        axis: 'y',
        layer: 'foliage'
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