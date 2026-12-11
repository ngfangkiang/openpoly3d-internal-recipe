// Asset: savanna_dry_grass_clump | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'savanna_dry_grass_clump',
    name: 'Savanna Dry Grass Clump',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'biome_foliage', 'ambient_fireflies'],
    sceneTags: ['savanna', 'outback', 'dry_grass', 'grass_clump', 'scatter', 'foliage', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_dry', options: ['golden_dry', 'sun_bleached', 'monsoon_edge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clumpHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.48, max: 1.10, step: 0.06 },
        foliageSpread: { type: 'number', group: 'proportion', default: 0.62, min: 0.42, max: 0.86, step: 0.06 },
        hasSeedPlumes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Savanna Clump',
            values: { colorway: 'golden_dry', accentColor: '', clumpHeight: 0.78, foliageSpread: 0.62, hasSeedPlumes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Scrub Tuft',
            values: { colorway: 'sun_bleached', accentColor: '', clumpHeight: 0.54, foliageSpread: 0.46, hasSeedPlumes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Outback Plume',
            values: { colorway: 'golden_dry', accentColor: '#FF9E2C', clumpHeight: 1.04, foliageSpread: 0.82, hasSeedPlumes: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Dusk Firefly Clump',
            values: { colorway: 'golden_dry', accentColor: '#FFAE34', clumpHeight: 0.84, foliageSpread: 0.66, hasSeedPlumes: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Monsoon Edge',
            values: { colorway: 'monsoon_edge', accentColor: '#FFB84D', clumpHeight: 0.66, foliageSpread: 0.76, hasSeedPlumes: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_termite_mound', 'savanna_red_boulder_cluster', 'savanna_watering_hole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_dry', 'sun_bleached', 'monsoon_edge'], 'golden_dry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clumpHeight = clamp(options.clumpHeight, 0.48, 1.10, 0.78);
    const foliageSpread = clamp(options.foliageSpread, 0.42, 0.86, 0.62);
    const hasSeedPlumes = options.hasSeedPlumes !== undefined ? Boolean(options.hasSeedPlumes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clumpHeight, foliageSpread, hasSeedPlumes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        golden_dry: {
            soil: '#9E5A3C',
            rock: '#B87A52',
            twig: '#8C6849',
            grassGold: '#D9A74A',
            grassOchre: '#C48A3B',
            grassDry: '#E2C285',
            plume: '#F5E2B8',
            tuftBase: '#8A5D2A',
            tuftTip: '#E5BE67',
            bud: '#D96B27',
            glow: '#FFAE34'
        },
        sun_bleached: {
            soil: '#A86E4C',
            rock: '#C4956E',
            twig: '#9E8264',
            grassGold: '#E3C67D',
            grassOchre: '#CBA461',
            grassDry: '#EFE0B6',
            plume: '#FAF0D4',
            tuftBase: '#9A7844',
            tuftTip: '#F0D99B',
            bud: '#CC7A35',
            glow: '#FFC45C'
        },
        monsoon_edge: {
            soil: '#7F4D34',
            rock: '#9B6B4D',
            twig: '#6F5238',
            grassGold: '#B8A844',
            grassOchre: '#8C9438',
            grassDry: '#D4B96E',
            plume: '#EDE2B2',
            tuftBase: '#5F6E2A',
            tuftTip: '#C9BA5A',
            bud: '#E05A3A',
            glow: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_dry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clumpH: clumpHeight * S,
        spreadR: foliageSpread * S,
        rMound: foliageSpread * 0.56 * S,
        moundH: 0.14 * S,
        bladeBaseW: 0.036 * S,
        windX: 0.14 * S,
        windZ: 0.08 * S,
        hasSeedPlumes
    });

    const matSoil = makeMat('mat_savanna_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: Math.max(0.88, roleProfile.roughnessLadder?.primary ?? 0.90),
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.55,
        aoTop: 1.02
    });
    const matRock = makeMat('mat_savanna_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.58,
        aoTop: 1.04
    });
    const matTwig = makeMat('mat_acacia_twig', 'wood_natural', {
        color: pal.twig,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'bark',
        aoMode: 'warm'
    });
    const matGrassGold = makeMat('mat_grass_gold', 'primary_surface', {
        color: pal.grassGold,
        roughness: 0.70,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.44,
        aoTop: 1.05
    });
    const matGrassOchre = makeMat('mat_grass_ochre', 'secondary_trim', {
        color: pal.grassOchre,
        roughness: 0.75,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.42,
        aoTop: 1.03
    });
    const matGrassDry = makeMat('mat_grass_dry', 'secondary_trim', {
        color: pal.grassDry,
        roughness: 0.80,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.46,
        aoTop: 1.02
    });
    const matPlume = makeMat('mat_seed_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.56,
        metalness: 0.03,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.06
    });
    const tuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        baseColor: pal.tuftBase,
        tipColor: pal.tuftTip
    });
    const matTuft = makeMat('mat_understory_tuft', 'primary_surface', {
        color: '#FFFFFF',
        map: tuftTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.48,
        aoTop: 1.02
    });
    const matBud = makeMat('mat_amber_bud', 'glass_clear', {
        color: pal.bud,
        roughness: 0.14,
        metalness: 0.12,
        clearcoat: 0.45,
        clearcoatRoughness: 0.14
    });
    const matGlow = makeMat('mat_firefly_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_dry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_savanna_soil) matByName.mat_savanna_soil.color.set(p.soil);
        if (matByName.mat_savanna_rock) matByName.mat_savanna_rock.color.set(p.rock);
        if (matByName.mat_acacia_twig) matByName.mat_acacia_twig.color.set(p.twig);
        if (matByName.mat_grass_gold) matByName.mat_grass_gold.color.set(p.grassGold);
        if (matByName.mat_grass_ochre) matByName.mat_grass_ochre.color.set(p.grassOchre);
        if (matByName.mat_grass_dry) matByName.mat_grass_dry.color.set(p.grassDry);
        if (matByName.mat_seed_plume) matByName.mat_seed_plume.color.set(p.plume);
        if (matByName.mat_amber_bud) matByName.mat_amber_bud.color.set(p.bud);
        if (matByName.mat_firefly_glow) {
            matByName.mat_firefly_glow.color.set(g);
            setDayEmissive(matByName.mat_firefly_glow, g, 0.18);
            setNightEmissive(matByName.mat_firefly_glow, g, 1.55);
        }
    });

    const moundGroup = makeGroup('soil_mound_group');
    animGroup.add(moundGroup);

    const mainMoundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14,
        hSeg: 10,
        amp: 0.08,
        freq: 2.2,
        scaleX: 1.08,
        scaleY: 0.36,
        scaleZ: 0.96,
        seed: 11
    });
    const mainMound = markNamedPart(makeMesh('savanna_soil_mound', mainMoundGeo, matSoil));
    mainMound.position.set(0, L.moundH * 0.42, 0);
    moundGroup.add(mainMound);

    const clodSpecs = [
        { name: 'soil_clod_east', r: L.rMound * 0.52, x: L.rMound * 0.56, z: L.rMound * 0.24, sx: 1.15, sy: 0.32, sz: 0.92, seed: 23 },
        { name: 'soil_clod_west', r: L.rMound * 0.48, x: -L.rMound * 0.48, z: -L.rMound * 0.34, sx: 1.05, sy: 0.30, sz: 1.12, seed: 37 }
    ];
    for (const c of clodSpecs) {
        const clod = makeMesh(c.name, makeSmoothBlob(c.r, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed }), matSoil);
        clod.position.set(c.x, L.moundH * 0.28, c.z);
        moundGroup.add(clod);
    }

    const pebbleSpecs = [
        { name: 'laterite_rock_hero', r: 0.085 * S, x: L.rMound * 0.62, z: L.rMound * 0.48, sx: 1.28, sy: 0.72, sz: 0.95, ry: 0.45, seed: 51 },
        { name: 'laterite_rock_mid', r: 0.062 * S, x: -L.rMound * 0.58, z: L.rMound * 0.44, sx: 1.12, sy: 0.68, sz: 1.05, ry: -0.72, seed: 67 },
        { name: 'laterite_rock_back', r: 0.072 * S, x: -L.rMound * 0.26, z: -L.rMound * 0.66, sx: 1.22, sy: 0.65, sz: 0.88, ry: 1.15, seed: 83 }
    ];
    if (L.hasSeedPlumes) {
        pebbleSpecs.push({ name: 'laterite_rock_side', r: 0.054 * S, x: L.rMound * 0.78, z: -L.rMound * 0.18, sx: 1.10, sy: 0.64, sz: 0.92, ry: 2.1, seed: 97 });
    }
    for (const p of pebbleSpecs) {
        const rawRock = makeSmoothBlob(p.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: p.sx, scaleY: p.sy, scaleZ: p.sz, seed: p.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.14, 0.28);
        const rock = markNamedPart(makeMesh(p.name, rockGeo, matRock));
        rock.position.set(p.x, p.r * p.sy * 0.62, p.z);
        rock.rotation.set((rand() - 0.5) * 0.12, p.ry, (rand() - 0.5) * 0.12);
        moundGroup.add(rock);
    }

    const understoryTuft = markNamedPart(makeGroundFoliageClump('grass_root_understory', matTuft, {
        blades: 10,
        width: L.rMound * 1.65,
        height: L.clumpH * 0.42,
        tiltDeg: 26,
        shadow: false
    }));
    understoryTuft.position.set(0, L.moundH * 0.52, 0);
    animGroup.add(understoryTuft);

    const bladeTips = [];
    const buildBladeRing = (prefix, count, ringRFrac, hMinFrac, hMaxFrac, reachMinFrac, reachMaxFrac, mat, widthScale, tubSeg) => {
        for (let i = 0; i < count; i++) {
            const baseAng = (i / count) * Math.PI * 2 + (rand() - 0.5) * (Math.PI / count) * 0.65;
            const rStart = L.rMound * ringRFrac * (0.72 + rand() * 0.42);
            const sx = Math.cos(baseAng) * rStart;
            const sz = Math.sin(baseAng) * rStart;
            const sy = L.moundH * 0.36;

            const h = L.clumpH * (hMinFrac + rand() * (hMaxFrac - hMinFrac));
            const reach = L.spreadR * (reachMinFrac + rand() * (reachMaxFrac - reachMinFrac));
            const dirX = Math.cos(baseAng);
            const dirZ = Math.sin(baseAng);
            const curlSide = (rand() - 0.5) * 0.14 * S;

            const p0 = [sx, sy, sz];
            const p1 = [
                sx + dirX * reach * 0.22 + L.windX * 0.20,
                sy + h * 0.46,
                sz + dirZ * reach * 0.22 + L.windZ * 0.20
            ];
            const p2 = [
                sx + dirX * reach * 0.64 + L.windX * 0.62 - dirZ * curlSide,
                sy + h * 0.88,
                sz + dirZ * reach * 0.64 + L.windZ * 0.62 + dirX * curlSide
            ];
            const p3 = [
                sx + dirX * reach + L.windX,
                sy + h * (0.64 + rand() * 0.24),
                sz + dirZ * reach + L.windZ
            ];

            const w0 = L.bladeBaseW * widthScale * (0.88 + rand() * 0.26);
            const geo = makeTaperedTube([p0, p1, p2, p3], [w0, w0 * 0.84, w0 * 0.46, w0 * 0.08], tubSeg, 6, {
                profile: 'ribbon',
                aspect: 0.28,
                edgePinch: 0.62,
                normalHint: [dirX, 0.25, dirZ]
            });
            const blade = makeMesh(`${prefix}_${i + 1}`, geo, mat);
            animGroup.add(blade);
            if (prefix === 'blade_mid' && i % 4 === 0) {
                bladeTips.push({ pos: p2, tip: p3 });
            }
        }
    };

    buildBladeRing('blade_inner', 8, 0.24, 0.84, 1.04, 0.34, 0.56, matGrassGold, 1.05, 8);
    buildBladeRing('blade_mid', 12, 0.46, 0.64, 0.86, 0.62, 0.92, matGrassOchre, 0.98, 8);
    buildBladeRing('blade_outer', 10, 0.66, 0.38, 0.58, 0.78, 1.06, matGrassDry, 0.90, 6);

    const budAnchors = [
        [L.rMound * 0.42, L.moundH * 0.72, L.rMound * 0.46, 0.026 * S],
        [L.rMound * 0.52, L.moundH * 0.64, L.rMound * 0.26, 0.021 * S],
        [-L.rMound * 0.44, L.moundH * 0.68, L.rMound * 0.38, 0.023 * S]
    ];
    for (const [idx, [bx, by, bz, rBud]] of budAnchors.entries()) {
        const bud = makeMesh(`savanna_amber_bud_${idx + 1}`, makeSmoothBlob(rBud, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 120 + idx }), matBud);
        bud.position.set(bx, by, bz);
        animGroup.add(bud);
    }

    if (L.hasSeedPlumes) {
        const plumeCount = 5;
        for (let i = 0; i < plumeCount; i++) {
            const ang = -0.35 + (i / plumeCount) * Math.PI * 2 + (rand() - 0.5) * 0.32;
            const rBase = L.rMound * (0.14 + rand() * 0.22);
            const sx = Math.cos(ang) * rBase;
            const sz = Math.sin(ang) * rBase;
            const sy = L.moundH * 0.42;
            const stalkH = L.clumpH * (1.06 + rand() * 0.18);
            const reach = L.spreadR * (0.42 + rand() * 0.24);
            const dx = Math.cos(ang);
            const dz = Math.sin(ang);

            const q0 = [sx, sy, sz];
            const q1 = [sx + dx * reach * 0.28 + L.windX * 0.35, sy + stalkH * 0.54, sz + dz * reach * 0.28 + L.windZ * 0.35];
            const q2 = [sx + dx * reach * 0.74 + L.windX * 0.85, sy + stalkH * 0.94, sz + dz * reach * 0.74 + L.windZ * 0.85];
            const q3 = [sx + dx * reach + L.windX * 1.15, sy + stalkH * 0.86, sz + dz * reach + L.windZ * 1.15];

            const rStalk = 0.011 * S;
            const stalk = makeMesh(`seed_stalk_${i + 1}`, makeTaperedTube([q0, q1, q2, q3], [rStalk, rStalk * 0.82, rStalk * 0.62, rStalk * 0.48], 8, 6), matGrassGold);
            animGroup.add(stalk);

            const rPlume = 0.036 * S * (0.88 + rand() * 0.24);
            const plumeGeo = makeSmoothBlob(rPlume, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 0.82, scaleY: 2.35, scaleZ: 0.82, seed: 140 + i });
            const plume = markNamedPart(makeMesh(`seed_plume_${i + 1}`, plumeGeo, matPlume));
            plume.position.set(q3[0] - (q3[0] - q2[0]) * 0.12, q3[1] - (q3[1] - q2[1]) * 0.12, q3[2] - (q3[2] - q2[2]) * 0.12);
            const tx = q3[0] - q2[0], ty = q3[1] - q2[1], tz = q3[2] - q2[2];
            plume.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(tx, ty, tz).normalize());
            animGroup.add(plume);

            if (i < 3) {
                const rFirefly = 0.018 * S;
                const orb = markNamedPart(makeMesh(`dusk_firefly_${i + 1}`, makeSmoothBlob(rFirefly, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 180 + i }), matGlow, false));
                orb.position.set(q2[0] + dx * 0.01 * S, q2[1] + 0.01 * S, q2[2] + dz * 0.01 * S);
                animGroup.add(orb);
            }
        }

        const twigPts = [
            [L.rMound * 0.22, L.moundH * 0.56, L.rMound * 0.48],
            [L.rMound * 0.54, L.moundH * 0.62, L.rMound * 0.62],
            [L.rMound * 0.84, L.moundH * 0.48, L.rMound * 0.54]
        ];
        const twig = markNamedPart(makeMesh('acacia_dry_twig', makeTaperedTube(twigPts, [0.022 * S, 0.016 * S, 0.008 * S], 8, 6), matTwig));
        animGroup.add(twig);

        const forkPts = [
            [L.rMound * 0.50, L.moundH * 0.60, L.rMound * 0.60],
            [L.rMound * 0.66, L.moundH * 0.82, L.rMound * 0.72]
        ];
        const twigFork = makeMesh('acacia_twig_fork', makeTaperedTube(forkPts, [0.013 * S, 0.006 * S], 6, 6), matTwig);
        animGroup.add(twigFork);
    } else if (bladeTips.length >= 2) {
        for (let i = 0; i < Math.min(2, bladeTips.length); i++) {
            const p = bladeTips[i].pos;
            const orb = markNamedPart(makeMesh(`dusk_firefly_${i + 1}`, makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 210 + i }), matGlow, false));
            orb.position.set(p[0], p[1], p[2]);
            animGroup.add(orb);
        }
    }

    addSocket('ground_center', animGroup, [0, L.moundH * 0.82, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0.04 * S, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(moundGroup, { name: 'col_savanna_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_savanna_grass_clump', type: 'box', parentNode: animGroup, layer: 'foliage' });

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