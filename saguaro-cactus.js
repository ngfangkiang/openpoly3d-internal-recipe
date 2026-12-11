// Asset: saguaro_cactus | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Sonoran saguaro diorama with fluted lofted trunk & J-arms, desert plinth, blossoms, nest cavity & trail stone
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'saguaro_cactus',
    name: 'Saguaro Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_landmark', 'desert_flora', 'night_bloom', 'equippable_sockets'],
    sceneTags: ['cactus', 'saguaro', 'desert', 'arid', 'nature', 'plant', 'western', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sonoran_jade', options: ['sonoran_jade', 'mesa_olive', 'moonlit_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.8, min: 2.6, max: 4.8, step: 0.2 },
        armCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasBlossomsAndNest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sonoran Hero Saguaro',
            values: { colorway: 'sonoran_jade', accentColor: '', trunkHeight: 3.8, armCount: 3, hasBlossomsAndNest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Desert Sprout',
            values: { colorway: 'mesa_olive', accentColor: '', trunkHeight: 2.6, armCount: 1, hasBlossomsAndNest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Giant Saguaro',
            values: { colorway: 'sonoran_jade', accentColor: '#FF6B8B', trunkHeight: 4.8, armCount: 4, hasBlossomsAndNest: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Night Bloomer',
            values: { colorway: 'moonlit_teal', accentColor: '#FFE066', trunkHeight: 4.0, armCount: 3, hasBlossomsAndNest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Arm Mesa Sentinel',
            values: { colorway: 'mesa_olive', accentColor: '#FF9E2C', trunkHeight: 3.4, armCount: 2, hasBlossomsAndNest: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_sandstone_arch', 'prickly_pear_cluster', 'adobe_trading_post', 'desert_wooden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sonoran_jade', 'mesa_olive', 'moonlit_teal'], 'sonoran_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.8, 3.8);
    const armCount = clampInt(options.armCount, 1, 4, 3);
    const hasBlossomsAndNest = options.hasBlossomsAndNest !== undefined ? Boolean(options.hasBlossomsAndNest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, armCount, hasBlossomsAndNest, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sonoran_jade: {
            cactus: '#4F9A52', cactusDark: '#3A7A42', bark: '#8B6B4A',
            sand: '#E4BF82', rock: '#C67D53', rockDark: '#9D5B39',
            spine: '#F4EAD2', petal: '#FFF7E4', fruit: '#D94B5A',
            glow: '#FFD54F', wood: '#8A5B36'
        },
        mesa_olive: {
            cactus: '#6E8E46', cactusDark: '#526D34', bark: '#7E6245',
            sand: '#DCA96E', rock: '#B86644', rockDark: '#8C4830',
            spine: '#EFE1BE', petal: '#FFEED2', fruit: '#E06444',
            glow: '#FF9E2C', wood: '#754C2C'
        },
        moonlit_teal: {
            cactus: '#3B8A76', cactusDark: '#2A665A', bark: '#6E5A4B',
            sand: '#C9AF8A', rock: '#8C7468', rockDark: '#66544D',
            spine: '#E5EFE8', petal: '#F0F9F4', fruit: '#E0537A',
            glow: '#FFE066', wood: '#694B38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sonoran_jade;
    const accentHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.32 * S,
        plinthBaseH: 0.20 * S,
        plinthCapH: 0.14 * S,
        plinthH: 0.32 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.36 * S,
        rTrunkMid: 0.33 * S,
        rTrunkTop: 0.28 * S,
        rArmBase: 0.22 * S,
        rArmMid: 0.21 * S,
        rArmTip: 0.17 * S,
        armCount,
        hasBlossomsAndNest: hasBlossomsAndNest ? 1 : 0
    });

    const makeFlutedProfile = (ribCount, ribAmp, pts) => {
        const out = [];
        for (let i = 0; i < pts; i++) {
            const a = (i / pts) * Math.PI * 2;
            const r = 1.0 + ribAmp * Math.cos(ribCount * a);
            out.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return out;
    };

    const matCactus = makeMat('mat_saguaro_body', 'primary_surface', {
        color: pal.cactus, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle', normalScale: 0.25, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matCactusPad = makeMat('mat_saguaro_prickly_pad', 'primary_surface', {
        color: pal.cactusDark, roughness: 0.48, metalness: 0.03,
        microKind: 'hide_wrinkle', normalScale: 0.22, aoMode: 'warm'
    });
    const matBark = makeMat('mat_saguaro_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microKind: 'bark', normalScale: 0.55, weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.02, aoMode: 'warm'
    });
    const matRock = makeMat('mat_desert_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matRockDark = makeMat('mat_desert_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.02
    });
    const matSpine = makeMat('mat_saguaro_spines', 'secondary_trim', {
        color: pal.spine, roughness: 0.62, metalness: 0.02
    });
    const matWood = makeMat('mat_desert_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02
    });
    const matIron = makeMat('mat_desert_iron', 'metal_hardware', {
        color: '#3F444E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPetal = makeMat('mat_saguaro_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.36, metalness: 0.02
    });
    const matFruit = makeMat('mat_saguaro_fruit', 'organic_skin', {
        color: pal.fruit, roughness: 0.34, metalness: 0.04
    });
    const matNestDark = makeMat('mat_nest_cavity', 'secondary_trim', {
        color: '#2C2018', roughness: 0.92, metalness: 0.0
    });
    const matBloomCore = makeMat('mat_saguaro_bloom_core', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: '#A98A48', tipColor: '#D6BE72'
    });
    const matGrass = makeMat('mat_desert_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sonoran_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saguaro_body) matByName.mat_saguaro_body.color.set(p.cactus);
        if (matByName.mat_saguaro_prickly_pad) matByName.mat_saguaro_prickly_pad.color.set(p.cactusDark);
        if (matByName.mat_saguaro_bark) matByName.mat_saguaro_bark.color.set(p.bark);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
        if (matByName.mat_desert_rock_dark) matByName.mat_desert_rock_dark.color.set(p.rockDark);
        if (matByName.mat_saguaro_spines) matByName.mat_saguaro_spines.color.set(p.spine);
        if (matByName.mat_saguaro_petal) matByName.mat_saguaro_petal.color.set(p.petal);
        if (matByName.mat_saguaro_fruit) matByName.mat_saguaro_fruit.color.set(p.fruit);
        if (matByName.mat_desert_wood) matByName.mat_desert_wood.color.set(p.wood);
        if (matByName.mat_saguaro_bloom_core) {
            matByName.mat_saguaro_bloom_core.color.set(g);
            setDayEmissive(matByName.mat_saguaro_bloom_core, g, 0.18);
            setNightEmissive(matByName.mat_saguaro_bloom_core, g, 1.55);
        }
    });

    // 1. Stepped Miniature Desert Diorama Plinth
    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.04 * S],
        [L.rPlinth * 0.98, L.plinthBaseH - 0.03 * S],
        [L.rPlinth * 0.92, L.plinthBaseH],
        [0, L.plinthBaseH]
    ], lodSeg(24, 14), [1.04, 1.0, 0.96]);
    const plinthBase = markNamedPart(makeMesh('desert_plinth_base', plinthBaseGeo, matRockDark));
    animGroup.add(plinthBase);

    const plinthCapGeo = makeLatheProfile([
        [0, L.plinthBaseH - 0.02 * S],
        [L.rPlinth * 0.90, L.plinthBaseH - 0.02 * S],
        [L.rPlinth * 0.91, L.plinthBaseH + L.plinthCapH * 0.55],
        [L.rPlinth * 0.84, L.plinthH],
        [L.rPlinth * 0.42, L.plinthH + 0.04 * S],
        [0, L.plinthH + 0.05 * S]
    ], lodSeg(24, 14), [1.04, 1.0, 0.96]);
    const plinthCap = markNamedPart(makeMesh('desert_sand_mound', plinthCapGeo, matSand));
    animGroup.add(plinthCap);

    // 2. Calloused Root Bark Collar & Fluted Main Saguaro Trunk
    const trunkBaseY = L.plinthH - 0.02 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rTrunkBase * 1.38, 0],
        [L.rTrunkBase * 1.24, 0.16 * S],
        [L.rTrunkBase * 1.06, 0.36 * S],
        [L.rTrunkBase * 0.96, 0.48 * S],
        [0, 0.48 * S]
    ], lodSeg(18, 12));
    const rootCollar = markNamedPart(makeMesh('saguaro_root_collar', collarGeo, matBark));
    rootCollar.position.set(0, trunkBaseY, 0);
    animGroup.add(rootCollar);

    const trunkProfile = makeFlutedProfile(10, 0.11, lodSeg(30, 20));
    const trunkPath = [
        [0, trunkBaseY + 0.02 * S, 0],
        [0.02 * S, trunkBaseY + L.trunkH * 0.30, 0.01 * S],
        [-0.02 * S, trunkBaseY + L.trunkH * 0.65, -0.01 * S],
        [0.01 * S, trunkBaseY + L.trunkH * 0.92, 0],
        [0.01 * S, trunkBaseY + L.trunkH, 0]
    ];
    const trunkStations = [
        { t: 0.00, profile: trunkProfile, scale: L.rTrunkBase * 1.12 },
        { t: 0.12, profile: trunkProfile, scale: L.rTrunkBase * 0.98 },
        { t: 0.50, profile: trunkProfile, scale: L.rTrunkMid },
        { t: 0.86, profile: trunkProfile, scale: L.rTrunkTop * 1.04 },
        { t: 0.94, profile: trunkProfile, scale: L.rTrunkTop * 0.86 },
        { t: 0.985, profile: trunkProfile, scale: L.rTrunkTop * 0.45 },
        { t: 1.00, profile: trunkProfile, scale: 0.02 * S }
    ];
    const trunkGeo = makeLoftSurface(trunkPath, trunkStations, {
        tubularSeg: lodSeg(20, 12),
        normalHint: [1, 0, 0],
        smoothCapNormals: true
    });
    const trunkMesh = markNamedPart(makeMesh('saguaro_main_trunk', trunkGeo, matCactus));
    animGroup.add(trunkMesh);

    // 3. Sculpted Pleated Saguaro J-Arms (1..4 Asymmetric Placements)
    const armConfigs = [
        { azDeg: 82, hFrac: 0.42, reach: 0.88 * S, rise: 1.28 * S, rScale: 1.00 },
        { azDeg: -102, hFrac: 0.54, reach: 0.82 * S, rise: 1.15 * S, rScale: 0.94 },
        { azDeg: -22, hFrac: 0.36, reach: 0.72 * S, rise: 0.92 * S, rScale: 0.86 },
        { azDeg: 158, hFrac: 0.48, reach: 0.76 * S, rise: 1.04 * S, rScale: 0.88 }
    ];
    const armProfile = makeFlutedProfile(8, 0.11, lodSeg(24, 16));
    const blossomAnchors = [
        { pos: [0.01 * S, trunkBaseY + L.trunkH - 0.02 * S, 0], rBase: L.rTrunkTop * 0.62, tilt: [0, 0, 0] }
    ];

    const armMeshes = [];
    for (let i = 0; i < armCount; i++) {
        const cfg = armConfigs[i];
        const az = (cfg.azDeg * Math.PI) / 180;
        const dx = Math.sin(az);
        const dz = Math.cos(az);
        const yAttach = trunkBaseY + L.trunkH * cfg.hFrac;
        const rBase = L.rArmBase * cfg.rScale;
        const rMid = L.rArmMid * cfg.rScale;
        const rTip = L.rArmTip * cfg.rScale;

        const armPath = [
            [dx * 0.08 * S, yAttach, dz * 0.08 * S],
            [dx * (L.rTrunkMid + cfg.reach * 0.45), yAttach - 0.04 * S, dz * (L.rTrunkMid + cfg.reach * 0.45)],
            [dx * (L.rTrunkMid + cfg.reach * 0.92), yAttach + 0.16 * S, dz * (L.rTrunkMid + cfg.reach * 0.92)],
            [dx * (L.rTrunkMid + cfg.reach), yAttach + cfg.rise * 0.58, dz * (L.rTrunkMid + cfg.reach)],
            [dx * (L.rTrunkMid + cfg.reach * 0.96), yAttach + cfg.rise * 0.90, dz * (L.rTrunkMid + cfg.reach * 0.96)],
            [dx * (L.rTrunkMid + cfg.reach * 0.95), yAttach + cfg.rise, dz * (L.rTrunkMid + cfg.reach * 0.95)]
        ];
        const armStations = [
            { t: 0.00, profile: armProfile, scale: rBase * 0.72 },
            { t: 0.16, profile: armProfile, scale: rBase * 0.88 },
            { t: 0.34, profile: armProfile, scale: rMid * 1.04 },
            { t: 0.78, profile: armProfile, scale: rMid * 0.98 },
            { t: 0.92, profile: armProfile, scale: rTip * 0.88 },
            { t: 0.98, profile: armProfile, scale: rTip * 0.44 },
            { t: 1.00, profile: armProfile, scale: 0.018 * S }
        ];
        const armGeo = makeLoftSurface(armPath, armStations, {
            tubularSeg: lodSeg(16, 10),
            normalHint: [0, 1, 0],
            smoothCapNormals: true
        });
        const armMesh = markNamedPart(makeMesh(`saguaro_arm_${i + 1}`, armGeo, matCactus));
        animGroup.add(armMesh);
        armMeshes.push(armMesh);

        // Calloused woody junction collar where arm emerges from trunk
        const juncGeo = makeSmoothBlob(rBase * 0.94, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 1.08, scaleZ: 0.65, seed: 11 + i });
        const junc = makeMesh(`saguaro_arm_collar_${i + 1}`, juncGeo, matBark);
        junc.position.set(dx * (L.rTrunkMid * 0.92), yAttach, dz * (L.rTrunkMid * 0.92));
        junc.rotation.y = az;
        animGroup.add(junc);

        if (i < 2) {
            blossomAnchors.push({
                pos: [dx * (L.rTrunkMid + cfg.reach * 0.95), yAttach + cfg.rise - 0.02 * S, dz * (L.rTrunkMid + cfg.reach * 0.95)],
                rBase: rTip * 0.62,
                tilt: [dz * 0.08, 0, -dx * 0.08]
            });
        }
    }

    // 4. Chunky Vinyl Spine Areole Studs Along Trunk Rib Crests
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.042 * S, 0.045 * S, 0.008 * S, 1, 2.4));
    const spineTiers = 4;
    for (let t = 0; t < spineTiers; t++) {
        const yFrac = 0.22 + t * 0.20;
        const yPos = trunkBaseY + L.trunkH * yFrac;
        const rAtY = L.rTrunkBase * (1 - yFrac) + L.rTrunkTop * yFrac;
        for (let k = 0; k < 5; k++) {
            const ribIdx = (k * 2 + (t % 2)) % 10;
            const ang = (ribIdx / 10) * Math.PI * 2;
            const rOut = rAtY * 1.09;
            const stud = makeMesh(`saguaro_spine_${t + 1}_${k + 1}`, studGeo, matSpine, false);
            stud.position.set(Math.cos(ang) * rOut, yPos, Math.sin(ang) * rOut);
            stud.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 5. Optional Crown Blossoms & Gila Woodpecker Nest Cavity (Hero Asymmetry)
    if (hasBlossomsAndNest) {
        const petalGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.68, scaleY: 0.36, scaleZ: 1.28, seed: 31 });
        const coreGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 37 });
        const budGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.85, seed: 41 });

        for (let b = 0; b < blossomAnchors.length; b++) {
            const anc = blossomAnchors[b];
            const bloomCount = b === 0 ? 3 : 2;
            for (let f = 0; f < bloomCount; f++) {
                const aF = (f / bloomCount) * Math.PI * 2 + b * 0.9;
                const rOff = anc.rBase * (b === 0 ? 0.62 : 0.45);
                const bx = anc.pos[0] + Math.cos(aF) * rOff;
                const by = anc.pos[1] - 0.01 * S;
                const bz = anc.pos[2] + Math.sin(aF) * rOff;

                const flowerCore = markNamedPart(makeMesh(`saguaro_bloom_core_${b + 1}_${f + 1}`, coreGeo, matBloomCore, false));
                flowerCore.position.set(bx, by + 0.045 * S, bz);
                animGroup.add(flowerCore);

                for (let p = 0; p < 5; p++) {
                    const aP = (p / 5) * Math.PI * 2 + f * 0.4;
                    const pet = makeMesh(`saguaro_petal_${b + 1}_${f + 1}_${p + 1}`, petalGeo, matPetal, false);
                    pet.position.set(bx + Math.sin(aP) * 0.068 * S, by + 0.025 * S, bz + Math.cos(aP) * 0.068 * S);
                    pet.rotation.set(-0.34, aP, 0);
                    animGroup.add(pet);
                }
            }
            if (b === 0) {
                const bud = makeMesh('saguaro_fruit_bud', budGeo, matFruit);
                bud.position.set(anc.pos[0] - anc.rBase * 0.55, anc.pos[1] - 0.03 * S, anc.pos[2] + anc.rBase * 0.48);
                bud.rotation.set(0.28, 0.4, 0.25);
                animGroup.add(bud);
            }
        }
        petalGeo.dispose();
        coreGeo.dispose();
        budGeo.dispose();

        // Gila Woodpecker Nest Cavity on Upper-Front-Right Flank
        const nestY = trunkBaseY + L.trunkH * 0.68;
        const nestAz = 0.48;
        const nestR = L.rTrunkMid * 0.98;
        const nestRimGeo = makeLatheProfile([
            [0.062 * S, -0.05 * S],
            [0.105 * S, -0.05 * S],
            [0.112 * S, 0.01 * S],
            [0.088 * S, 0.042 * S],
            [0.062 * S, 0.028 * S],
            [0.062 * S, -0.05 * S]
        ], lodSeg(14, 10));
        const nestRim = markNamedPart(makeMesh('saguaro_nest_rim', nestRimGeo, matBark));
        nestRim.position.set(Math.sin(nestAz) * nestR, nestY, Math.cos(nestAz) * nestR);
        nestRim.rotation.set(Math.PI * 0.5, 0, -nestAz);
        animGroup.add(nestRim);

        const nestHoleGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.96, scaleY: 1.06, scaleZ: 0.55, seed: 53 });
        const nestHole = makeMesh('saguaro_nest_cavity', nestHoleGeo, matNestDark, false);
        nestHole.position.set(Math.sin(nestAz) * (nestR - 0.01 * S), nestY, Math.cos(nestAz) * (nestR - 0.01 * S));
        nestHole.rotation.y = nestAz;
        animGroup.add(nestHole);
    }

    // 6. Desert Diorama Ground Scatter (Clamped Strictly Inside Plinth)
    const boulderConfigs = [
        { name: 'desert_boulder_hero', x: -0.64 * S, z: 0.42 * S, r: 0.28 * S, sx: 1.25, sy: 0.78, sz: 1.05, seed: 61, mat: matRock },
        { name: 'desert_boulder_rear', x: 0.56 * S, z: -0.58 * S, r: 0.24 * S, sx: 1.15, sy: 0.72, sz: 1.22, seed: 67, mat: matRockDark },
        { name: 'desert_pebble_front', x: 0.62 * S, z: 0.48 * S, r: 0.14 * S, sx: 1.32, sy: 0.62, sz: 0.95, seed: 73, mat: matRock }
    ];
    for (const bc of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bc.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: bc.seed
        })));
        const bMesh = markNamedPart(makeMesh(bc.name, bGeo, bc.mat));
        bMesh.position.set(bc.x, L.plinthH + bc.r * bc.sy * 0.42, bc.z);
        bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    // Baby Prickly Pear Cluster (Front-Left Asymmetric Focal Accent)
    const padBaseGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.36, seed: 79 });
    const pad1 = markNamedPart(makeMesh('prickly_pear_pad_1', padBaseGeo, matCactusPad));
    pad1.position.set(-0.52 * S, L.plinthH + 0.14 * S, -0.34 * S);
    pad1.rotation.set(0.10, 0.52, -0.14);
    animGroup.add(pad1);

    const pad2 = makeMesh('prickly_pear_pad_2', padBaseGeo, matCactusPad);
    pad2.scale.set(0.76, 0.76, 0.78);
    pad2.position.set(-0.62 * S, L.plinthH + 0.34 * S, -0.38 * S);
    pad2.rotation.set(-0.08, 0.38, 0.34);
    animGroup.add(pad2);

    const pad3 = makeMesh('prickly_pear_pad_3', padBaseGeo, matCactusPad);
    pad3.scale.set(0.66, 0.66, 0.72);
    pad3.position.set(-0.40 * S, L.plinthH + 0.30 * S, -0.26 * S);
    pad3.rotation.set(0.12, 0.72, -0.40);
    animGroup.add(pad3);
    padBaseGeo.dispose();

    const tunaGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 83 });
    const tuna1 = makeMesh('prickly_pear_fruit_1', tunaGeo, matFruit);
    tuna1.position.set(-0.66 * S, L.plinthH + 0.48 * S, -0.40 * S);
    animGroup.add(tuna1);
    const tuna2 = makeMesh('prickly_pear_fruit_2', tunaGeo, matFruit);
    tuna2.position.set(-0.34 * S, L.plinthH + 0.42 * S, -0.24 * S);
    animGroup.add(tuna2);
    tunaGeo.dispose();

    // Grounded Desert Grass Clumps
    const grass1 = makeGroundFoliageClump('desert_grass_clump_1', matGrass, { blades: 6, width: 0.36 * S, height: 0.28 * S, tiltDeg: 28 });
    grass1.position.set(-0.38 * S, L.plinthH - 0.01 * S, 0.62 * S);
    animGroup.add(grass1);

    const grass2 = makeGroundFoliageClump('desert_grass_clump_2', matGrass, { blades: 5, width: 0.32 * S, height: 0.24 * S, tiltDeg: 32 });
    grass2.position.set(0.32 * S, L.plinthH - 0.01 * S, -0.68 * S);
    grass2.rotation.y = 1.1;
    animGroup.add(grass2);

    // 7. Miniature Desert Trail-Marker Stone with 512px Desert Sunburst Motif Decal
    const markerX = 0.52 * S;
    const markerZ = 0.56 * S;
    const markerMesh = markNamedPart(makeMesh(
        'desert_trail_marker',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.46 * S, 0.14 * S, 0.03 * S, 2, 2.4, 0.88)),
        matWood
    ));
    markerMesh.position.set(markerX, L.plinthH + 0.20 * S, markerZ);
    markerMesh.rotation.set(-0.04, -0.42, 0.03);
    animGroup.add(markerMesh);

    const ironBand = makeMesh(
        'desert_marker_band',
        makeRoundedBox(0.34 * S, 0.05 * S, 0.16 * S, 0.012 * S, 1, 2.5),
        matIron
    );
    ironBand.position.set(markerX, L.plinthH + 0.06 * S, markerZ);
    ironBand.rotation.copy(markerMesh.rotation);
    animGroup.add(ironBand);

    const desertMotifMat = makeCanvasDecal('mat_desert_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.wood,
            primaryColor: '#F2C14E',
            accentColor: pal.rock
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('desert_marker_emblem', markerMesh, desertMotifMat, [0.22 * S, 0.22 * S], {
        face: '+z',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.01 * S, trunkBaseY + L.trunkH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthCap], { name: 'col_desert_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([trunkMesh, ...armMeshes], { name: 'col_saguaro_body', type: 'box', parentNode: animGroup, layer: 'foliage' });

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