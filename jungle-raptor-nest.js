// Asset: jungle_raptor_nest | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Vinyl-chibi prehistoric jungle raptor nest with woven twig rim, speckled egg clutch, fern clumps, and optional arching root shelter with glowing fungi.

export const meta = {
    id: 'jungle_raptor_nest',
    name: 'Jungle Raptor Nest',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_focal', 'egg_clutch', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['jungle', 'raptor', 'nest', 'dinosaur', 'eggs', 'nature', 'prehistoric', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_canopy', options: ['emerald_canopy', 'volcanic_fern', 'twilight_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestRadius: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.1 },
        eggCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasRootShelterAndFungi: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Canopy Nest',
            values: { colorway: 'emerald_canopy', accentColor: '', nestRadius: 1.15, eggCount: 4, hasRootShelterAndFungi: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Open Clearing Clutch',
            values: { colorway: 'emerald_canopy', accentColor: '', nestRadius: 0.95, eggCount: 2, hasRootShelterAndFungi: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpha Brood Sanctuary',
            values: { colorway: 'volcanic_fern', accentColor: '', nestRadius: 1.35, eggCount: 5, hasRootShelterAndFungi: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Spore Glow',
            values: { colorway: 'twilight_moss', accentColor: '#00E5FF', nestRadius: 1.15, eggCount: 3, hasRootShelterAndFungi: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Basalt Brood',
            values: { colorway: 'volcanic_fern', accentColor: '#FF9E2C', nestRadius: 1.25, eggCount: 5, hasRootShelterAndFungi: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['jungle_raptor_hatchling', 'prehistoric_fern_cluster', 'mossy_amber_outcrop', 'wooden_expedition_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_canopy', 'volcanic_fern', 'twilight_moss'], 'emerald_canopy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestRadius = clamp(options.nestRadius, 0.95, 1.35, 1.15);
    const eggCount = clampInt(options.eggCount, 2, 5, 4);
    const hasRootShelterAndFungi = options.hasRootShelterAndFungi !== undefined ? Boolean(options.hasRootShelterAndFungi) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, nestRadius, eggCount, hasRootShelterAndFungi, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_canopy: {
            soil: '#5E4430', bark: '#6E4726', rock: '#6C757D', moss: '#4C9A42',
            fernBase: '#2A6B38', fernTip: '#6EC84E', egg: '#EAE2C8', eggSpot: '#4E7A48',
            bone: '#E4D8BE', amber: '#E88B28', glow: '#FF9E2C'
        },
        volcanic_fern: {
            soil: '#4B3A32', bark: '#583A24', rock: '#525964', moss: '#648F3A',
            fernBase: '#365E30', fernTip: '#94BA42', egg: '#E6D6C2', eggSpot: '#9E4B32',
            bone: '#DFD2BC', amber: '#FF7B24', glow: '#FF9E2C'
        },
        twilight_moss: {
            soil: '#463C4A', bark: '#523B38', rock: '#5C6478', moss: '#3B8C6E',
            fernBase: '#225952', fernTip: '#4EC4A8', egg: '#DCE4E8', eggSpot: '#456B8C',
            bone: '#D8D6DE', amber: '#4AD6E8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_canopy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: nestRadius * S,
        rInner: nestRadius * 0.64 * S,
        moundH: 0.36 * S,
        bowlFloorY: 0.16 * S,
        rTwig: 0.048 * S,
        eggH: 0.34 * S,
        rEgg: 0.125 * S,
        archH: 1.18 * S,
        rArch: 0.115 * S,
        eggCount,
        hasRootShelterAndFungi
    });

    const matSoil = makeMat('mat_nest_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_nest_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matRock = makeMat('mat_nest_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_nest_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 42, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFoliage = makeMat('mat_nest_foliage', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.64, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.0
    });
    const matEgg = makeMat('mat_nest_egg', 'organic_skin', {
        color: pal.egg, roughness: 0.36, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.32, microKind: 'scales'
    });
    const matEggSpot = makeMat('mat_nest_egg_spot', 'secondary_trim', {
        color: pal.eggSpot, roughness: 0.44, metalness: 0.03
    });
    const matBone = makeMat('mat_nest_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone'
    });
    const matAmber = makeMat('mat_nest_amber', 'glass_clear', {
        color: pal.amber, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.84, depthWrite: false
    });
    const matSporeGlow = makeMat('mat_nest_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_canopy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_soil) matByName.mat_nest_soil.color.set(p.soil);
        if (matByName.mat_nest_bark) matByName.mat_nest_bark.color.set(p.bark);
        if (matByName.mat_nest_rock) matByName.mat_nest_rock.color.set(p.rock);
        if (matByName.mat_nest_moss) matByName.mat_nest_moss.color.set(p.moss);
        if (matByName.mat_nest_egg) matByName.mat_nest_egg.color.set(p.egg);
        if (matByName.mat_nest_egg_spot) matByName.mat_nest_egg_spot.color.set(p.eggSpot);
        if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
        if (matByName.mat_nest_amber) matByName.mat_nest_amber.color.set(p.amber);
        if (matByName.mat_nest_spore_glow) {
            matByName.mat_nest_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_spore_glow, g, 0.24);
            setNightEmissive(matByName.mat_nest_spore_glow, g, 1.55);
        }
    });

    const moundProfile = [
        [0, 0],
        [L.rOuter * 1.04, 0],
        [L.rOuter * 1.02, L.moundH * 0.22],
        [L.rOuter * 0.94, L.moundH * 0.58],
        [L.rOuter * 0.84, L.moundH * 0.92],
        [L.rOuter * 0.74, L.moundH * 1.0],
        [L.rInner * 0.96, L.moundH * 0.82],
        [L.rInner * 0.72, L.bowlFloorY + 0.04 * S],
        [L.rInner * 0.36, L.bowlFloorY],
        [0, L.bowlFloorY]
    ];
    const moundGeo = bakeConvexEdgeHighlight(makeLatheProfile(moundProfile, 24));
    const moundMesh = markNamedPart(makeMesh('nest_earth_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const mossBedGeo = makeSmoothBlob(L.rInner * 0.82, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.02, scaleY: 0.20, scaleZ: 0.98, seed: 11
    });
    const mossBed = markNamedPart(makeMesh('nest_moss_lining', mossBedGeo, matMoss));
    mossBed.position.set(0, L.bowlFloorY + 0.02 * S, 0);
    animGroup.add(mossBed);

    const twigCount = 10;
    for (let i = 0; i < twigCount; i++) {
        const a0 = (i / twigCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const span = 0.92 + rand() * 0.34;
        const rMid = L.rOuter * (0.76 + (i % 2) * 0.07);
        const yBase = L.moundH * (0.78 + (i % 3) * 0.12);
        const pts = [];
        for (let k = 0; k <= 4; k++) {
            const u = k / 4;
            const ang = a0 + u * span;
            const rCur = rMid + Math.sin(u * Math.PI) * 0.08 * S + (u === 0 || u === 1 ? -0.04 * S : 0.03 * S);
            const yCur = yBase + Math.sin(u * Math.PI) * 0.07 * S + (u - 0.5) * 0.06 * S;
            pts.push([Math.cos(ang) * rCur, yCur, Math.sin(ang) * rCur]);
        }
        const rStart = L.rTwig * (0.85 + rand() * 0.28);
        const twigGeo = makeTaperedTube(pts, [rStart, rStart * 0.82, rStart * 0.52], 14, 6);
        const twig = makeMesh(`nest_woven_twig_${i + 1}`, twigGeo, matBark);
        if (i === 0) markNamedPart(twig);
        animGroup.add(twig);
    }

    const eggProfile = [
        [0, 0],
        [L.rEgg * 0.52, L.eggH * 0.05],
        [L.rEgg * 0.92, L.eggH * 0.22],
        [L.rEgg * 1.0, L.eggH * 0.42],
        [L.rEgg * 0.88, L.eggH * 0.66],
        [L.rEgg * 0.62, L.eggH * 0.86],
        [L.rEgg * 0.28, L.eggH * 0.97],
        [0, L.eggH]
    ];
    const eggGeo = makeLatheProfile(eggProfile, 16);
    const spotGeo = makeSmoothBlob(L.rEgg * 0.24, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.75, scaleZ: 0.42, seed: 19 });

    const eggLayouts = [
        [0.0, 0.02, 0.06, -0.08, 1.08],
        [-0.36, 0.24, 0.16, 0.14, 0.98],
        [0.36, 0.20, -0.14, -0.18, 0.96],
        [-0.24, -0.34, -0.18, 0.12, 0.94],
        [0.30, -0.30, 0.15, -0.16, 0.92]
    ];
    for (let e = 0; e < L.eggCount; e++) {
        const [fx, fz, rx, rz, sc] = eggLayouts[e];
        const ex = fx * L.rInner;
        const ez = fz * L.rInner;
        const ey = L.bowlFloorY + 0.04 * S;
        const eggMesh = makeMesh(`raptor_egg_${e + 1}`, eggGeo, matEgg);
        eggMesh.position.set(ex, ey, ez);
        eggMesh.rotation.set(rx, e * 1.25, rz);
        eggMesh.scale.setScalar(sc);
        if (e === 0) markNamedPart(eggMesh);
        animGroup.add(eggMesh);

        for (let sp = 0; sp < 3; sp++) {
            const sa = sp * 2.1 + e * 0.7;
            const sh = L.eggH * (0.32 + sp * 0.18);
            const sr = L.rEgg * (0.94 - sp * 0.10);
            const spot = makeMesh(`raptor_egg_${e + 1}_spot_${sp + 1}`, spotGeo, matEggSpot, false);
            spot.position.set(Math.cos(sa) * sr, sh, Math.sin(sa) * sr);
            spot.rotation.y = -sa + Math.PI * 0.5;
            eggMesh.add(spot);
        }

        if (e === 0) {
            const crackCoreGeo = makeSmoothBlob(L.rEgg * 0.48, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.15, seed: 33 });
            const crackCore = makeMesh('hero_egg_glow_core', crackCoreGeo, matSporeGlow, false);
            crackCore.position.set(0, L.eggH * 0.76, 0);
            eggMesh.add(crackCore);

            const capProfile = [
                [0, 0],
                [L.rEgg * 0.54, 0.01 * S],
                [L.rEgg * 0.66, 0.04 * S],
                [L.rEgg * 0.42, 0.09 * S],
                [0, 0.11 * S]
            ];
            const capGeo = makeLatheProfile(capProfile, 12);
            const capMesh = makeMesh('hero_egg_cracked_cap', capGeo, matEggSpot);
            capMesh.position.set(0.025 * S, L.eggH * 0.88, 0.02 * S);
            capMesh.rotation.set(0.24, 0.4, -0.22);
            eggMesh.add(capMesh);
        }
    }
    eggGeo.dispose();
    spotGeo.dispose();

    const boulderConfigs = [
        { name: 'nest_boulder_rear_l', x: -L.rOuter * 0.82, z: -L.rOuter * 0.58, r: 0.34 * S, sy: 0.78, seed: 101 },
        { name: 'nest_boulder_rear_r', x: L.rOuter * 0.78, z: -L.rOuter * 0.62, r: 0.28 * S, sy: 0.72, seed: 102 },
        { name: 'nest_boulder_front_l', x: -L.rOuter * 0.86, z: L.rOuter * 0.44, r: 0.24 * S, sy: 0.68, seed: 103 },
        { name: 'nest_marker_stone', x: L.rOuter * 0.82, z: L.rOuter * 0.52, r: 0.26 * S, sy: 0.56, seed: 104 }
    ];
    let markerStone = null;
    for (const bc of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
            { pos: [0, bc.r * bc.sy * 0.62, 0], rx: bc.r * 1.05, ry: bc.r * bc.sy, rz: bc.r * 0.92 },
            { pos: [bc.r * 0.42, bc.r * bc.sy * 0.44, bc.r * 0.22], rx: bc.r * 0.65, ry: bc.r * bc.sy * 0.72, rz: bc.r * 0.68 },
            { pos: [-bc.r * 0.36, bc.r * bc.sy * 0.48, -bc.r * 0.20], rx: bc.r * 0.58, ry: bc.r * bc.sy * 0.68, rz: bc.r * 0.62 }
        ], { resolution: 16, blend: 0.12 * S, noiseAmp: 0.022 * S, seed: bc.seed }));
        const bMesh = makeMesh(bc.name, bGeo, matRock);
        bMesh.position.set(bc.x, 0.02 * S, bc.z);
        bMesh.rotation.y = (rand() - 0.5) * 0.8;
        if (bc.name === 'nest_marker_stone') {
            markerStone = markNamedPart(bMesh);
        }
        animGroup.add(bMesh);
    }

    if (markerStone) {
        const fossilMat = makeCanvasDecal('mat_raptor_claw_fossil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#4B525C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#C9B996';
            ctx2d.lineWidth = w * 0.04;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E8D8B0';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5, h * 0.66, w * 0.14, h * 0.11, 0, 0, Math.PI * 2);
            ctx2d.fill();
            const toes = [[-0.20, 0.42, -0.35], [0, 0.28, 0], [0.20, 0.42, 0.35]];
            for (const [tx, ty, rot] of toes) {
                ctx2d.save();
                ctx2d.translate(w * (0.5 + tx), h * ty);
                ctx2d.rotate(rot);
                ctx2d.beginPath();
                ctx2d.moveTo(0, -h * 0.14);
                ctx2d.quadraticCurveTo(w * 0.07, 0, 0, h * 0.14);
                ctx2d.quadraticCurveTo(-w * 0.07, 0, 0, -h * 0.14);
                ctx2d.fill();
                ctx2d.restore();
            }
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04, clipCircle: true });
        mountSurfaceDecal('raptor_claw_fossil_decal', markerStone, fossilMat, [0.24 * S, 0.24 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const mossCoords = [
        [-L.rOuter * 0.68, L.moundH * 0.62, L.rOuter * 0.62, 0.22 * S],
        [L.rOuter * 0.64, L.moundH * 0.58, L.rOuter * 0.66, 0.20 * S],
        [0.08 * S, L.moundH * 0.66, -L.rOuter * 0.86, 0.24 * S],
        [-L.rOuter * 0.92, 0.14 * S, -L.rOuter * 0.12, 0.19 * S],
        [L.rOuter * 0.90, 0.14 * S, -L.rOuter * 0.14, 0.21 * S]
    ];
    for (let m = 0; m < mossCoords.length; m++) {
        const [mx, my, mz, mr] = mossCoords[m];
        const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.12, seed: 50 + m });
        const mMesh = makeMesh(`nest_moss_puff_${m + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        mMesh.rotation.y = m * 1.1;
        animGroup.add(mMesh);
    }

    const fernAngles = [0.35, 1.15, 2.05, 2.85, 3.85, 5.15];
    for (let f = 0; f < fernAngles.length; f++) {
        const fa = fernAngles[f];
        const fr = L.rOuter * (0.94 + (f % 2) * 0.08);
        const fern = makeGroundFoliageClump(`nest_fern_clump_${f + 1}`, matFoliage, {
            blades: 6, width: 0.42 * S, height: 0.46 * S, tiltDeg: 38 + (f % 3) * 6, shadow: true
        });
        fern.position.set(Math.cos(fa) * fr, 0.02 * S, Math.sin(fa) * fr);
        fern.rotation.y = -fa + Math.PI * 0.5;
        if (f === 0) markNamedPart(fern);
        animGroup.add(fern);
    }

    for (let b = 0; b < 2; b++) {
        const bonePts = [
            [-L.rOuter * 0.42 - b * 0.14 * S, 0.04 * S, L.rOuter * 0.72 + b * 0.08 * S],
            [-L.rOuter * 0.52 - b * 0.14 * S, 0.20 * S, L.rOuter * 0.86 + b * 0.08 * S],
            [-L.rOuter * 0.40 - b * 0.12 * S, 0.28 * S, L.rOuter * 0.96 + b * 0.06 * S]
        ];
        const boneGeo = makeTaperedTube(bonePts, [0.036 * S, 0.026 * S, 0.012 * S], 10, 6);
        const boneMesh = makeMesh(`nest_prehistoric_rib_${b + 1}`, boneGeo, matBone);
        animGroup.add(boneMesh);
    }

    let rootArchMesh = null;
    if (L.hasRootShelterAndFungi) {
        const archPts = [
            [-L.rOuter * 0.96, 0.02 * S, -L.rOuter * 0.54],
            [-L.rOuter * 0.84, L.archH * 0.52, -L.rOuter * 0.62],
            [-L.rOuter * 0.28, L.archH * 0.96, -L.rOuter * 0.52],
            [L.rOuter * 0.36, L.archH * 0.90, -L.rOuter * 0.48],
            [L.rOuter * 0.86, L.archH * 0.44, -L.rOuter * 0.56],
            [L.rOuter * 0.98, 0.02 * S, -L.rOuter * 0.44]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            archPts,
            [L.rArch * 1.45, L.rArch * 1.15, L.rArch * 0.92, L.rArch * 0.86, L.rArch * 1.05, L.rArch * 1.32],
            22, 8
        ));
        rootArchMesh = markNamedPart(makeMesh('nest_root_arch_main', archGeo, matBark));
        animGroup.add(rootArchMesh);

        const buttressConfigs = [
            [[-L.rOuter * 0.84, L.archH * 0.46, -L.rOuter * 0.60], [-L.rOuter * 1.10, 0.16 * S, -L.rOuter * 0.22], [-L.rOuter * 1.16, 0.02 * S, 0.04 * S]],
            [[L.rOuter * 0.82, L.archH * 0.40, -L.rOuter * 0.54], [L.rOuter * 1.06, 0.16 * S, -L.rOuter * 0.18], [L.rOuter * 1.12, 0.02 * S, 0.06 * S]]
        ];
        for (let k = 0; k < buttressConfigs.length; k++) {
            const btGeo = makeTaperedTube(buttressConfigs[k], [L.rArch * 0.85, L.rArch * 0.62, L.rArch * 0.42], 12, 7);
            const btMesh = makeMesh(`nest_root_buttress_${k + 1}`, btGeo, matBark);
            animGroup.add(btMesh);
        }

        const vineAnchors = [
            [-0.24 * S, L.archH * 0.92, -L.rOuter * 0.50, 0.34 * S],
            [0.14 * S, L.archH * 0.92, -L.rOuter * 0.48, 0.40 * S],
            [0.48 * S, L.archH * 0.82, -L.rOuter * 0.50, 0.30 * S]
        ];
        for (let v = 0; v < vineAnchors.length; v++) {
            const [vx, vy, vz, vLen] = vineAnchors[v];
            const vPts = [
                [vx, vy + 0.03 * S, vz],
                [vx + (v - 1) * 0.04 * S, vy - vLen * 0.52, vz + 0.05 * S],
                [vx + (v - 1) * 0.06 * S, vy - vLen, vz + 0.08 * S]
            ];
            const vGeo = makeTaperedTube(vPts, [0.022 * S, 0.016 * S, 0.008 * S], 10, 6);
            animGroup.add(makeMesh(`nest_hanging_vine_${v + 1}`, vGeo, matMoss));
        }

        const amberPositions = [
            [-L.rOuter * 0.72, L.archH * 0.66, -L.rOuter * 0.54, 0.075 * S],
            [L.rOuter * 0.62, L.archH * 0.72, -L.rOuter * 0.46, 0.062 * S]
        ];
        for (let a = 0; a < amberPositions.length; a++) {
            const [ax, ay, az, ar] = amberPositions[a];
            const aGeo = makeSmoothBlob(ar, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.88, scaleY: 1.24, scaleZ: 0.88, seed: 80 + a });
            const aMesh = makeMesh(`nest_amber_resin_${a + 1}`, aGeo, matAmber, false);
            aMesh.position.set(ax, ay, az);
            animGroup.add(aMesh);
        }

        const fungiSpecs = [
            { x: -L.rOuter * 0.86, y: 0.24 * S, z: -L.rOuter * 0.26, h: 0.22 * S, rCap: 0.11 * S, tiltZ: 0.18 },
            { x: -L.rOuter * 0.96, y: 0.16 * S, z: -L.rOuter * 0.14, h: 0.16 * S, rCap: 0.082 * S, tiltZ: 0.26 },
            { x: -L.rOuter * 0.74, y: 0.30 * S, z: -L.rOuter * 0.38, h: 0.14 * S, rCap: 0.072 * S, tiltZ: -0.14 },
            { x: L.rOuter * 0.88, y: 0.18 * S, z: -L.rOuter * 0.34, h: 0.18 * S, rCap: 0.090 * S, tiltZ: -0.20 }
        ];
        for (let m = 0; m < fungiSpecs.length; m++) {
            const fs = fungiSpecs[m];
            const stemPts = [
                [0, -0.02 * S, 0],
                [Math.sin(fs.tiltZ) * fs.h * 0.45, fs.h * 0.52, 0],
                [Math.sin(fs.tiltZ) * fs.h, fs.h, 0]
            ];
            const stemGeo = makeTaperedTube(stemPts, [fs.rCap * 0.28, fs.rCap * 0.22, fs.rCap * 0.18], 8, 6);
            const stemMesh = makeMesh(`nest_fungi_stem_${m + 1}`, stemGeo, matBone);
            stemMesh.position.set(fs.x, fs.y, fs.z);
            animGroup.add(stemMesh);

            const capProfile = [
                [0, 0],
                [fs.rCap * 0.86, 0.005 * S],
                [fs.rCap * 1.0, fs.rCap * 0.22],
                [fs.rCap * 0.74, fs.rCap * 0.56],
                [fs.rCap * 0.32, fs.rCap * 0.76],
                [0, fs.rCap * 0.80]
            ];
            const capGeo = makeLatheProfile(capProfile, 14);
            const capMesh = makeMesh(`nest_fungi_cap_${m + 1}`, capGeo, matSporeGlow);
            capMesh.position.set(fs.x + Math.sin(fs.tiltZ) * fs.h, fs.y + fs.h - 0.015 * S, fs.z);
            capMesh.rotation.z = -fs.tiltZ;
            if (m === 0) markNamedPart(capMesh);
            animGroup.add(capMesh);
        }
    }

    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rOuter + 0.16 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('nest_center', animGroup, [0, L.bowlFloorY + 0.16 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.hasRootShelterAndFungi ? L.archH + 0.08 * S : L.moundH + 0.12 * S, L.hasRootShelterAndFungi ? -L.rOuter * 0.50 : 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(moundMesh, { name: 'col_nest_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (rootArchMesh) {
        addAutoCollider(rootArchMesh, { name: 'col_nest_root_arch', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}