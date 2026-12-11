// Asset: cactus_barrel | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ribbed desert barrel cactus on sculpted sandstone mound with staggered spine starbursts,
// crown desert blossoms, asymmetric baby pup offshoots, chiseled desert boulders, and sunburst petroglyph stone.

export const meta = {
    id: 'cactus_barrel',
    name: 'Desert Barrel Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['desert_flora', 'biome_scatter', 'night_bloom', 'equippable_sockets'],
    sceneTags: ['cactus', 'barrel_cactus', 'desert', 'flora', 'arid', 'succulent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sonoran', options: ['golden_sonoran', 'sage_mojave', 'crimson_prickly'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.56, max: 1.02, step: 0.06 },
        ribCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasCrownBloom: { type: 'boolean', group: 'structure', default: true },
        hasOffshoots: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Sonoran', values: { colorway: 'golden_sonoran', accentColor: '', barrelHeight: 0.78, ribCount: 12, hasCrownBloom: true, hasOffshoots: true, nightMode: false } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'sage_mojave', accentColor: '', barrelHeight: 0.56, ribCount: 8, hasCrownBloom: false, hasOffshoots: false, nightMode: false } },
        grand_max: { label: 'Elder Crown', values: { colorway: 'crimson_prickly', accentColor: '', barrelHeight: 1.02, ribCount: 16, hasCrownBloom: true, hasOffshoots: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Bloom', values: { colorway: 'sage_mojave', accentColor: '#FF9E2C', barrelHeight: 0.84, ribCount: 12, hasCrownBloom: true, hasOffshoots: true, nightMode: true } },
        alt_silhouette: { label: 'Solo Crimson', values: { colorway: 'crimson_prickly', accentColor: '#FF5E7E', barrelHeight: 0.68, ribCount: 10, hasCrownBloom: true, hasOffshoots: false, nightMode: false } }
    },
    relatedAssets: ['desert_saguaro_cactus', 'desert_sandstone_arch', 'arid_oasis_palm', 'desert_terracotta_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sonoran', 'sage_mojave', 'crimson_prickly'], 'golden_sonoran');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelHeight = clamp(options.barrelHeight, 0.56, 1.02, 0.78);
    const ribCount = clampInt(options.ribCount, 8, 16, 12);
    const hasCrownBloom = options.hasCrownBloom !== undefined ? Boolean(options.hasCrownBloom) : true;
    const hasOffshoots = options.hasOffshoots !== undefined ? Boolean(options.hasOffshoots) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, barrelHeight, ribCount, hasCrownBloom, hasOffshoots, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sonoran: {
            body: '#3F8E4C', rib: '#56AD5E', spine: '#E5B84B',
            wool: '#F2E5C4', petal: '#FFB82E', glow: '#FF9E2C',
            sand: '#DFBC82', rock: '#B8764F', wood: '#8A6748'
        },
        sage_mojave: {
            body: '#4B866C', rib: '#67A688', spine: '#E8D29B',
            wool: '#EFE9D8', petal: '#FF7D4D', glow: '#FFAE38',
            sand: '#D8BD8D', rock: '#9E785D', wood: '#7D634C'
        },
        crimson_prickly: {
            body: '#357E52', rib: '#4E9B68', spine: '#D97B4A',
            wool: '#F5E4C8', petal: '#E23D63', glow: '#FF4B7D',
            sand: '#D9A773', rock: '#A45A40', wood: '#735139'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sonoran;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = barrelHeight / 0.78;

    const L = strictLayout({
        S,
        ribCount,
        hasCrownBloom,
        hasOffshoots,
        moundH: 0.14 * S,
        rMound: 0.64 * S,
        barrelBaseY: 0.105 * S,
        barrelH: barrelHeight,
        rBarrel: 0.36 * S,
        rRibTube: clamp(0.056 * S * (12 / ribCount), 0.036 * S, 0.068 * S, 0.054 * S),
        rCrownWool: 0.145 * S,
        crownTopY: 0.105 * S + barrelHeight * 0.945
    });

    const matSand = makeMat('mat_cactus_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_cactus_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_cactus_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matBody = makeMat('mat_cactus_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, aoBottom: 0.56, aoTop: 1.04
    });
    const matRib = makeMat('mat_cactus_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.40, metalness: 0.05, aoBottom: 0.62, aoTop: 1.05
    });
    const matSpine = makeMat('mat_cactus_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.34, metalness: 0.12, microKind: 'horn_bone'
    });
    const matWool = makeMat('mat_cactus_wool', 'cloth_accent', {
        color: pal.wool, roughness: 0.88, metalness: 0.01, microKind: 'cloth'
    });
    const matPetal = makeMat('mat_cactus_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.36, metalness: 0.04
    });
    const matBloomCore = makeMat('mat_cactus_bloom_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const petroDecalMat = makeCanvasDecal('mat_cactus_petroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.rock, primaryColor: pal.spine, accentColor: pal.petal, transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sonoran;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cactus_sand) matByName.mat_cactus_sand.color.set(p.sand);
        if (matByName.mat_cactus_rock) matByName.mat_cactus_rock.color.set(p.rock);
        if (matByName.mat_cactus_wood) matByName.mat_cactus_wood.color.set(p.wood);
        if (matByName.mat_cactus_body) matByName.mat_cactus_body.color.set(p.body);
        if (matByName.mat_cactus_rib) matByName.mat_cactus_rib.color.set(p.rib);
        if (matByName.mat_cactus_spine) matByName.mat_cactus_spine.color.set(p.spine);
        if (matByName.mat_cactus_wool) matByName.mat_cactus_wool.color.set(p.wool);
        if (matByName.mat_cactus_petal) matByName.mat_cactus_petal.color.set(p.petal);
        if (matByName.mat_cactus_bloom_core) {
            matByName.mat_cactus_bloom_core.color.set(g);
            setDayEmissive(matByName.mat_cactus_bloom_core, g, 0.18);
            setNightEmissive(matByName.mat_cactus_bloom_core, g, 1.45);
        }
    });

    const evalBarrel = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const r = L.rBarrel * (0.64 + 0.36 * Math.sin(Math.pow(t, 0.78) * Math.PI * 0.92)) * (1 - 0.50 * Math.pow(t, 4.2));
        const dip = t > 0.86 ? -0.055 * L.barrelH * Math.pow((t - 0.86) / 0.14, 2) : 0;
        const y = L.barrelBaseY + t * L.barrelH + dip;
        return { r, y };
    };

    const moundPairs = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.00, L.moundH * 0.24],
        [L.rMound * 0.93, L.moundH * 0.58],
        [L.rMound * 0.76, L.moundH * 0.86],
        [L.rMound * 0.44, L.moundH * 0.98],
        [0, L.moundH]
    ];
    const plinthMound = markNamedPart(makeMesh('cactus_sand_mound', makeLatheProfile(moundPairs, 24, [1.04, 1, 0.96]), matSand));
    animGroup.add(plinthMound);

    const collarGeo = makeSmoothBlob(0.28 * S, { wSeg: 12, hSeg: 8, amp: 0.09, scaleX: 1.45, scaleY: 0.32, scaleZ: 1.38, seed: 17 });
    const sandCollar = makeMesh('cactus_root_berm', collarGeo, matSand);
    sandCollar.position.set(0.02 * S, L.moundH * 0.78, -0.01 * S);
    animGroup.add(sandCollar);

    const barrelPairs = [[0, L.barrelBaseY]];
    for (let k = 0; k <= 14; k++) {
        const { r, y } = evalBarrel(k / 14);
        barrelPairs.push([r, y]);
    }
    barrelPairs.push([0, L.barrelBaseY + L.barrelH * 0.90]);
    const barrelCore = markNamedPart(makeMesh('cactus_barrel_core', makeLatheProfile(barrelPairs, 24), matBody));
    animGroup.add(barrelCore);

    const areoleGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.72, seed: 31 });
    const spineStarPts = [
        [0, 0.064 * S],
        [0.011 * S, 0.018 * S],
        [0.054 * S, 0.022 * S],
        [0.016 * S, -0.006 * S],
        [0.036 * S, -0.048 * S],
        [0, -0.016 * S],
        [-0.036 * S, -0.048 * S],
        [-0.016 * S, -0.006 * S],
        [-0.054 * S, 0.022 * S],
        [-0.011 * S, 0.018 * S]
    ];
    const spineClusterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineStarPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S }));

    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const ribPts = [];
        const ribRadii = [];
        for (let k = 0; k <= 9; k++) {
            const u = 0.04 + (k / 9) * 0.90;
            const { r, y } = evalBarrel(u);
            const rCenter = Math.max(0.02 * S, r - L.rRibTube * 0.28);
            ribPts.push([sinA * rCenter, y, cosA * rCenter]);
            const swell = 0.48 + 0.52 * Math.sin(((u - 0.04) / 0.90) * Math.PI);
            ribRadii.push(L.rRibTube * swell);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, { tubularSeg: 10, radialSeg: 7, capEnds: true });
        const ribMesh = makeMesh(`cactus_rib_${i + 1}`, ribGeo, matRib);
        if (i === 0) markNamedPart(ribMesh);
        animGroup.add(ribMesh);

        const elevs = [0.38 + (i % 2) * 0.07, 0.68 + ((i + 1) % 2) * 0.06];
        for (let eIdx = 0; eIdx < elevs.length; eIdx++) {
            const u = elevs[eIdx];
            const { r, y } = evalBarrel(u);
            const { r: rNext, y: yNext } = evalBarrel(Math.min(0.98, u + 0.03));
            const slopePitch = Math.atan2(-(rNext - r), Math.max(0.001, yNext - y));
            const rSurface = r + L.rRibTube * 0.60;

            const pad = makeMesh(`cactus_areole_${i + 1}_${eIdx + 1}`, areoleGeo, matWool, false);
            pad.position.set(sinA * rSurface, y, cosA * rSurface);
            pad.rotation.set(0, ang, 0);
            pad.rotateX(slopePitch);
            animGroup.add(pad);

            const sp = makeMesh(`cactus_spine_star_${i + 1}_${eIdx + 1}`, spineClusterGeo, matSpine, false);
            const rSpine = rSurface + 0.014 * S;
            sp.position.set(sinA * rSpine, y + Math.sin(-slopePitch) * 0.012 * S, cosA * rSpine);
            sp.rotation.set(0, ang, 0);
            sp.rotateX(slopePitch - 0.14);
            sp.rotateZ((rand() - 0.5) * 0.45);
            animGroup.add(sp);
        }
    }
    areoleGeo.dispose();
    spineClusterGeo.dispose();

    const woolGeo = makeSmoothBlob(L.rCrownWool, { wSeg: 12, hSeg: 8, amp: 0.11, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.15, seed: 53 });
    const apexWool = markNamedPart(makeMesh('cactus_apex_wool', woolGeo, matWool));
    apexWool.position.set(0, L.crownTopY - 0.02 * S, 0);
    animGroup.add(apexWool);

    if (L.hasCrownBloom) {
        const flowerCount = 6;
        const rBloomRing = L.rCrownWool * 0.96;
        const petalShapePts = [
            [0, 0.068 * S],
            [0.020 * S, 0.044 * S],
            [0.016 * S, 0.010 * S],
            [0.062 * S, 0.024 * S],
            [0.044 * S, -0.010 * S],
            [0.014 * S, -0.016 * S],
            [0.040 * S, -0.056 * S],
            [0, -0.032 * S],
            [-0.040 * S, -0.056 * S],
            [-0.014 * S, -0.016 * S],
            [-0.044 * S, -0.010 * S],
            [-0.062 * S, 0.024 * S],
            [-0.016 * S, 0.010 * S],
            [-0.020 * S, 0.044 * S]
        ];
        const petalGeo = makeBeveledExtrude(petalShapePts, 0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.006 * S });
        const coreGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 71 });

        for (let f = 0; f < flowerCount; f++) {
            const fAng = (f / flowerCount) * Math.PI * 2 + 0.35;
            const fx = Math.sin(fAng) * rBloomRing;
            const fz = Math.cos(fAng) * rBloomRing;
            const fy = L.crownTopY + 0.012 * S;

            const blossom = makeMesh(`cactus_crown_blossom_${f + 1}`, petalGeo, matPetal);
            blossom.position.set(fx, fy, fz);
            blossom.rotation.set(0, fAng, 0);
            blossom.rotateX(0.32);
            if (f === 0) markNamedPart(blossom);
            animGroup.add(blossom);

            const stamen = makeMesh(`cactus_blossom_core_${f + 1}`, coreGeo, matBloomCore, false);
            stamen.position.set(fx + Math.sin(fAng) * 0.006 * S, fy + 0.018 * S, fz + Math.cos(fAng) * 0.006 * S);
            animGroup.add(stamen);
        }
        petalGeo.dispose();
        coreGeo.dispose();
    }

    const petroStone = markNamedPart(makeMesh('cactus_petroglyph_stone', makeRoundedBox(0.22 * S, 0.16 * S, 0.11 * S, 0.028 * S, 2, 2.4), matRock));
    petroStone.position.set(-L.rMound * 0.56, L.moundH * 0.78 + 0.03 * S, L.rMound * 0.50);
    petroStone.rotation.set(-0.20, -0.52, 0.04);
    animGroup.add(petroStone);
    mountSurfaceDecal('cactus_petroglyph_decal', petroStone, petroDecalMat, [0.14 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const baseRocks = [
        { name: 'cactus_boulder_rear_l', x: L.rMound * 0.52, z: -L.rMound * 0.44, rad: 0.13 * S, sx: 1.25, sy: 0.76, sz: 1.08, ry: 0.4 },
        { name: 'cactus_boulder_front_r', x: -L.rMound * 0.46, z: -L.rMound * 0.50, rad: 0.10 * S, sx: 1.15, sy: 0.68, sz: 0.95, ry: -0.7 }
    ];
    for (let bi = 0; bi < baseRocks.length; bi++) {
        const br = baseRocks[bi];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br.rad, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: br.sx, scaleY: br.sy, scaleZ: br.sz, seed: 91 + bi * 13
        })));
        const rockMesh = makeMesh(br.name, rockGeo, matRock);
        rockMesh.position.set(br.x, L.moundH * 0.62 + br.rad * br.sy * 0.36, br.z);
        rockMesh.rotation.set(0.05, br.ry, -0.04);
        animGroup.add(rockMesh);
    }

    if (L.hasOffshoots) {
        const pupConfigs = [
            { name: 'cactus_pup_front_r', x: 0.34 * S, z: 0.25 * S, h: 0.29 * S, rPup: 0.145 * S, tiltX: 0.22, tiltZ: -0.26 },
            { name: 'cactus_pup_rear_l', x: -0.32 * S, z: -0.26 * S, h: 0.23 * S, rPup: 0.120 * S, tiltX: -0.20, tiltZ: 0.22 }
        ];
        const pupWoolGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 121 });

        for (let pi = 0; pi < pupConfigs.length; pi++) {
            const pc = pupConfigs[pi];
            const pupGroup = new THREE.Group();
            pupGroup.name = `${pc.name}_grp`;
            pupGroup.position.set(pc.x, L.moundH * 0.72, pc.z);
            pupGroup.rotation.set(pc.tiltX, pi * 1.1, pc.tiltZ);
            animGroup.add(pupGroup);

            const pPairs = [
                [0, 0],
                [pc.rPup * 0.68, pc.h * 0.06],
                [pc.rPup * 0.98, pc.h * 0.44],
                [pc.rPup * 0.88, pc.h * 0.78],
                [pc.rPup * 0.44, pc.h * 0.98],
                [0, pc.h * 0.94]
            ];
            const pupBody = makeMesh(pc.name, makeLatheProfile(pPairs, 16), matBody);
            if (pi === 0) markNamedPart(pupBody);
            pupGroup.add(pupBody);

            const miniRibs = 6;
            for (let mr = 0; mr < miniRibs; mr++) {
                const mAng = (mr / miniRibs) * Math.PI * 2;
                const mPts = [
                    [Math.sin(mAng) * pc.rPup * 0.62, pc.h * 0.10, Math.cos(mAng) * pc.rPup * 0.62],
                    [Math.sin(mAng) * pc.rPup * 0.92, pc.h * 0.48, Math.cos(mAng) * pc.rPup * 0.92],
                    [Math.sin(mAng) * pc.rPup * 0.66, pc.h * 0.86, Math.cos(mAng) * pc.rPup * 0.66]
                ];
                const mRibGeo = makeTaperedTube(mPts, [0.018 * S, 0.028 * S, 0.016 * S], { tubularSeg: 6, radialSeg: 6, capEnds: true });
                pupGroup.add(makeMesh(`${pc.name}_rib_${mr + 1}`, mRibGeo, matRib));
            }

            const pWool = makeMesh(`${pc.name}_wool`, pupWoolGeo, matWool, false);
            pWool.position.set(0, pc.h * 0.92, 0);
            pupGroup.add(pWool);
        }
        pupWoolGeo.dispose();

        const twigPts = [
            [0.36 * S, L.moundH * 0.74, -0.26 * S],
            [0.24 * S, L.moundH * 0.92, -0.38 * S],
            [0.06 * S, L.moundH * 0.84, -0.44 * S],
            [-0.10 * S, L.moundH * 0.72, -0.42 * S]
        ];
        const driftwood = markNamedPart(makeMesh('cactus_driftwood_twig', makeTaperedTube(twigPts, [0.024 * S, 0.020 * S, 0.015 * S, 0.010 * S], { tubularSeg: 8, radialSeg: 6, capEnds: true }), matWood));
        animGroup.add(driftwood);
    }

    addSocket('tile_center', animGroup, [0, L.moundH * 0.88, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY + 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(barrelCore, { name: 'col_cactus_barrel', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinthMound, { name: 'col_cactus_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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