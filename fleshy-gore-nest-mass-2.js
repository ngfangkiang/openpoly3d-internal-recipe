// Asset: fleshy_gore_nest_mass | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fleshy_gore_nest_mass',
    name: 'Fleshy Gore Nest Mass',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['organic_nest', 'bioluminescent_spores', 'equippable_sockets'],
    sceneTags: ['alien', 'organic', 'nest', 'hive', 'biomass', 'horror', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_viscera', options: ['crimson_viscera', 'blight_ichor', 'abyssal_chitin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestRadius: { type: 'number', group: 'proportion', default: 1.5, min: 1.2, max: 1.8, step: 0.15 },
        ribArchCount: { type: 'integer', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasEggCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Brood Nest',
            values: { colorway: 'crimson_viscera', accentColor: '', nestRadius: 1.5, ribArchCount: 4, hasEggCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Spore Mound',
            values: { colorway: 'crimson_viscera', accentColor: '', nestRadius: 1.2, ribArchCount: 0, hasEggCluster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Blight Overmind Hive',
            values: { colorway: 'blight_ichor', accentColor: '', nestRadius: 1.8, ribArchCount: 6, hasEggCluster: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Hive',
            values: { colorway: 'abyssal_chitin', accentColor: '#FF3B6B', nestRadius: 1.5, ribArchCount: 4, hasEggCluster: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Twin-Rib Spawner',
            values: { colorway: 'blight_ichor', accentColor: '#76FF03', nestRadius: 1.65, ribArchCount: 2, hasEggCluster: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_spore_pod_cluster', 'chitin_hive_spire', 'bio_tendril_barricade', 'acid_brood_egg_sac'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_viscera', 'blight_ichor', 'abyssal_chitin'], 'crimson_viscera');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestRadius = clamp(options.nestRadius, 1.2, 1.8, 1.5);
    const ribArchCount = clampInt(options.ribArchCount, 0, 6, 4);
    const hasEggCluster = options.hasEggCluster !== undefined ? Boolean(options.hasEggCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nestRadius, ribArchCount, hasEggCluster, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_viscera: {
            flesh: '#8E2A3B',
            sinew: '#541824',
            soil: '#36262C',
            bone: '#D9C7B0',
            membrane: '#FF85A1',
            glow: '#FF3B6B'
        },
        blight_ichor: {
            flesh: '#6D3749',
            sinew: '#412031',
            soil: '#2C2B28',
            bone: '#CFC6A8',
            membrane: '#B4FF66',
            glow: '#76FF03'
        },
        abyssal_chitin: {
            flesh: '#4C2A4F',
            sinew: '#2B1733',
            soil: '#242530',
            bone: '#C7C2D4',
            membrane: '#7CEEFF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_viscera;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinth = nestRadius * S;
    const plinthH = 0.24 * S;
    const moundH = 1.08 * S;
    const rMaw = 0.42 * S;
    const mawTopY = plinthH + moundH * 0.88;

    const L = strictLayout({
        S,
        rPlinth,
        plinthH,
        moundH,
        rMaw,
        mawTopY,
        rHeart: 0.28 * S,
        ribArchCount,
        hasEggCluster: hasEggCluster ? 1 : 0
    });

    const matSoil = makeMat('mat_nest_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.45
    });
    const matFlesh = makeMat('mat_nest_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.44, metalness: 0.04,
        clearcoat: 0.28, clearcoatRoughness: 0.34,
        microKind: 'hide_wrinkle', aoMode: 'warm', aoBottom: 0.48
    });
    const matSinew = makeMat('mat_nest_sinew', 'secondary_trim', {
        color: pal.sinew, roughness: 0.54, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'warm', aoBottom: 0.50
    });
    const matBone = makeMat('mat_nest_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.66, metalness: 0.03,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.56
    });
    const matCore = makeMat('mat_nest_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const matMembrane = makeMat('mat_nest_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.48, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_viscera;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_soil) matByName.mat_nest_soil.color.set(p.soil);
        if (matByName.mat_nest_flesh) matByName.mat_nest_flesh.color.set(p.flesh);
        if (matByName.mat_nest_sinew) matByName.mat_nest_sinew.color.set(p.sinew);
        if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
        if (matByName.mat_nest_membrane) matByName.mat_nest_membrane.color.set(p.membrane);
        if (matByName.mat_nest_core) {
            matByName.mat_nest_core.color.set(g);
            setDayEmissive(matByName.mat_nest_core, g, 0.30);
            setNightEmissive(matByName.mat_nest_core, g, 1.55);
        }
    });

    // Primary: Grounded Alien Basalt & Creep Plinth (watertight lathe base)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.92, L.plinthH * 0.86],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('nest_plinth_base', makeLatheProfile(plinthPts, 24), matSoil));
    animGroup.add(plinthBase);

    const creepRimGeo = makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: 18, hSeg: 10, amp: 0.08, freq: 2.6,
        scaleX: 1.04, scaleY: 0.16, scaleZ: 0.98, seed: seed + 11
    });
    const creepRim = markNamedPart(makeMesh('nest_creep_rim', creepRimGeo, matSinew));
    creepRim.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(creepRim);

    // Primary: Porous Sculpted Fleshy Core Mass via makeImplicitBlob
    const rCore = L.rPlinth * 0.62;
    const fleshPrimitives = [
        { op: 'add', pos: [0, L.plinthH + 0.42 * S, 0], r: rCore * 0.95 },
        { op: 'add', pos: [-rCore * 0.48, L.plinthH + 0.56 * S, -rCore * 0.36], r: rCore * 0.68 },
        { op: 'add', pos: [rCore * 0.46, L.plinthH + 0.36 * S, rCore * 0.34], r: rCore * 0.58 },
        { op: 'add', pos: [-rCore * 0.42, L.plinthH + 0.30 * S, rCore * 0.44], r: rCore * 0.52 },
        { op: 'add', pos: [rCore * 0.40, L.plinthH + 0.44 * S, -rCore * 0.42], r: rCore * 0.56 },
        { op: 'add', a: [-rCore * 0.72, L.plinthH + 0.12 * S, 0.12 * S], b: [-rCore * 0.25, L.plinthH + 0.52 * S, -0.10 * S], r: [0.22 * S, 0.30 * S] },
        { op: 'add', a: [rCore * 0.70, L.plinthH + 0.12 * S, -0.16 * S], b: [rCore * 0.22, L.plinthH + 0.48 * S, 0.14 * S], r: [0.20 * S, 0.28 * S] },
        { op: 'sub', pos: [0, L.mawTopY + 0.14 * S, 0], r: L.rMaw * 1.18 },
        { op: 'sub', pos: [rCore * 0.76, L.plinthH + 0.44 * S, rCore * 0.26], r: 0.20 * S },
        { op: 'sub', pos: [-rCore * 0.74, L.plinthH + 0.52 * S, -rCore * 0.22], r: 0.18 * S }
    ];
    const fleshMassGeo = makeImplicitBlob(fleshPrimitives, {
        resolution: 26, blend: 0.28, noiseAmp: 0.032, noiseFreq: 3.1, creaseAO: 0.48, seed: seed + 23
    });
    const fleshMass = markNamedPart(makeMesh('nest_flesh_mass', fleshMassGeo, matFlesh));
    animGroup.add(fleshMass);

    // Primary: Central Crater Maw Lip, Pulsing Heart Core & Translucent Membrane
    const mawLipPts = [
        [0, -0.16 * S],
        [L.rMaw * 0.62, -0.16 * S],
        [L.rMaw * 1.18, -0.06 * S],
        [L.rMaw * 1.24, 0.08 * S],
        [L.rMaw * 0.96, 0.16 * S],
        [L.rMaw * 0.66, 0.10 * S],
        [L.rMaw * 0.54, -0.06 * S],
        [0, -0.08 * S]
    ];
    const mawLip = markNamedPart(makeMesh('nest_maw_lip', makeLatheProfile(mawLipPts, 22), matSinew));
    mawLip.position.set(0, L.mawTopY - 0.10 * S, 0);
    animGroup.add(mawLip);

    const heartCoreGeo = makeSmoothBlob(L.rHeart, {
        wSeg: 14, hSeg: 12, amp: 0.10, freq: 3.0,
        scaleX: 1.06, scaleY: 0.92, scaleZ: 1.04, seed: seed + 37
    });
    const heartCore = markNamedPart(makeMesh('nest_heart_core', heartCoreGeo, matCore, false));
    heartCore.position.set(0, L.mawTopY - 0.04 * S, 0);
    animGroup.add(heartCore);

    const heartMembraneGeo = makeSmoothBlob(L.rHeart * 1.26, {
        wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.2,
        scaleX: 1.05, scaleY: 0.86, scaleZ: 1.05, seed: seed + 41
    });
    const heartMembrane = markNamedPart(makeMesh('nest_heart_membrane', heartMembraneGeo, matMembrane, false));
    heartMembrane.position.set(0, L.mawTopY - 0.02 * S, 0);
    animGroup.add(heartMembrane);

    // Secondary: Asymmetric Hero Spore-Vent Chimney on rear-left dorsal hump (-X, -Z)
    const ventGroupPos = [-rCore * 0.52, L.plinthH + 0.66 * S, -rCore * 0.40];
    const ventPts = [
        [0, -0.18 * S],
        [0.28 * S, -0.18 * S],
        [0.32 * S, 0.04 * S],
        [0.24 * S, 0.34 * S],
        [0.28 * S, 0.52 * S],
        [0.20 * S, 0.58 * S],
        [0.14 * S, 0.44 * S],
        [0, 0.40 * S]
    ];
    const ventStack = markNamedPart(makeMesh('nest_vent_stack_hero', makeLatheProfile(ventPts, 18), matFlesh));
    ventStack.position.set(ventGroupPos[0], ventGroupPos[1], ventGroupPos[2]);
    ventStack.rotation.set(-0.22, 0.35, 0.24);
    animGroup.add(ventStack);

    const ventGlowGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: seed + 49 });
    const ventGlow = makeMesh('nest_vent_lumen_glow', ventGlowGeo, matCore, false);
    ventGlow.position.set(ventGroupPos[0] - 0.11 * S, ventGroupPos[1] + 0.45 * S, ventGroupPos[2] - 0.09 * S);
    animGroup.add(ventGlow);

    // Secondary: 8 Radial Creeping Vascular Tendrils snaking from mound into plinth
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const twist = (i % 2 === 0 ? 1 : -1) * (0.14 + rand() * 0.12);
        const rInner = L.rMaw * 0.92;
        const rMid = L.rPlinth * (0.58 + rand() * 0.08);
        const rOuter = L.rPlinth * (0.86 + rand() * 0.06);
        const pts = [
            [Math.cos(ang) * rInner, L.mawTopY - 0.16 * S, Math.sin(ang) * rInner],
            [Math.cos(ang + twist * 0.5) * rMid, L.plinthH + 0.42 * S + (rand() - 0.5) * 0.10 * S, Math.sin(ang + twist * 0.5) * rMid],
            [Math.cos(ang + twist) * (rOuter * 0.86), L.plinthH + 0.12 * S, Math.sin(ang + twist) * (rOuter * 0.86)],
            [Math.cos(ang + twist * 1.15) * rOuter, L.plinthH - 0.04 * S, Math.sin(ang + twist * 1.15) * rOuter]
        ];
        const rVeinBase = (0.095 + (i % 3) * 0.018) * S;
        const veinGeo = makeTaperedTube(pts, [rVeinBase, rVeinBase * 0.82, rVeinBase * 0.58, rVeinBase * 0.28], 14, 8, { capEnds: true });
        const veinMesh = makeMesh(`nest_vein_${i + 1}`, veinGeo, i % 2 === 0 ? matSinew : matFlesh);
        animGroup.add(veinMesh);
    }

    // Secondary: 6 Organic Fleshy Tumor Lobes embedded around flanks (all views detailed)
    const lobeSpecs = [
        [0.64, 0.36, 0.28, 0.26, 1.18, 0.84],
        [-0.68, 0.34, 0.22, 0.24, 1.12, 0.88],
        [0.18, -0.70, 0.30, 0.27, 1.20, 0.86],
        [-0.56, -0.52, 0.28, 0.25, 1.10, 0.92],
        [0.66, -0.34, 0.24, 0.22, 1.14, 0.82],
        [-0.22, 0.68, 0.22, 0.23, 1.16, 0.80]
    ];
    for (let i = 0; i < lobeSpecs.length; i++) {
        const [fx, fz, yOff, rLobe, sx, sy] = lobeSpecs[i];
        const lobeGeo = makeSmoothBlob(rLobe * S, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8,
            scaleX: sx, scaleY: sy, scaleZ: 1.06, seed: seed + 60 + i * 7
        });
        const lobe = makeMesh(`nest_lobe_${i + 1}`, lobeGeo, i % 3 === 0 ? matSinew : matFlesh);
        lobe.position.set(fx * L.rPlinth * 0.82, L.plinthH + yOff * S, fz * L.rPlinth * 0.82);
        lobe.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(lobe);
    }

    // Structure Knob 1: Chitinous Rib Arches curving over central maw (0 | 2 | 4 | 6)
    if (ribArchCount > 0) {
        const collarPts = [
            [0, -0.05 * S],
            [0.14 * S, -0.05 * S],
            [0.16 * S, 0.04 * S],
            [0.10 * S, 0.12 * S],
            [0, 0.12 * S]
        ];
        const collarGeo = makeLatheProfile(collarPts, 10);
        for (let i = 0; i < ribArchCount; i++) {
            const ang = (i / ribArchCount) * Math.PI * 2 + Math.PI * 0.18;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const rBase = L.rPlinth * 0.56;
            const rMid = L.rPlinth * 0.66;
            const rTip = L.rMaw * 0.58;
            const hPeak = L.mawTopY + (0.58 + (i % 2) * 0.14) * S;
            const ribPts = [
                [ca * rBase, L.plinthH + 0.16 * S, sa * rBase],
                [ca * rMid, L.plinthH + 0.68 * S, sa * rMid],
                [ca * (rBase * 0.78), hPeak, sa * (rBase * 0.78)],
                [ca * rTip, hPeak - 0.16 * S, sa * rTip]
            ];
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.095 * S, 0.082 * S, 0.058 * S, 0.022 * S], 14, 8, { capEnds: true }));
            const rib = markNamedPart(makeMesh(`nest_rib_arch_${i + 1}`, ribGeo, matBone));
            animGroup.add(rib);

            const collar = makeMesh(`nest_rib_collar_${i + 1}`, collarGeo, matSinew);
            collar.position.set(ca * rBase, L.plinthH + 0.22 * S, sa * rBase);
            collar.rotation.set(sa * 0.22, 0, -ca * 0.22);
            animGroup.add(collar);
        }
        collarGeo.dispose();
    }

    // Tertiary: 8 Ringed Bone Maw Fangs gripping the crater edge
    const fangPts = [
        [0, -0.04 * S],
        [0.055 * S, -0.04 * S],
        [0.048 * S, 0.08 * S],
        [0.024 * S, 0.20 * S],
        [0, 0.26 * S]
    ];
    const fangGeo = bakeConvexEdgeHighlight(makeLatheProfile(fangPts, 8));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.12;
        const rFang = L.rMaw * 0.96;
        const fang = makeMesh(`nest_maw_fang_${i + 1}`, fangGeo, matBone);
        fang.position.set(Math.cos(ang) * rFang, L.mawTopY + 0.01 * S, Math.sin(ang) * rFang);
        fang.rotation.y = -ang;
        fang.rotateZ(0.46 + (rand() - 0.5) * 0.14);
        const fScale = 0.85 + (i % 2) * 0.28;
        fang.scale.set(fScale, fScale, fScale);
        animGroup.add(fang);
    }
    fangGeo.dispose();

    // Structure Knob 2: Bioluminescent Egg-Sac Cluster nested in fleshy calyx cups
    if (hasEggCluster) {
        const eggPlacements = [
            [0.44, 0.56, 0.17, 0.16],
            [0.64, 0.36, 0.13, 0.14],
            [-0.48, 0.52, 0.15, 0.15],
            [-0.58, -0.22, 0.14, 0.15],
            [0.34, -0.60, 0.16, 0.14]
        ];
        const cupPts = [
            [0, -0.06 * S],
            [0.14 * S, -0.06 * S],
            [0.18 * S, 0.04 * S],
            [0.15 * S, 0.12 * S],
            [0.09 * S, 0.06 * S],
            [0, 0.04 * S]
        ];
        const cupGeo = makeLatheProfile(cupPts, 12);
        for (let i = 0; i < eggPlacements.length; i++) {
            const [ex, ez, rEggUnit, yLift] = eggPlacements[i];
            const px = ex * (L.rPlinth - 0.22 * S);
            const pz = ez * (L.rPlinth - 0.22 * S);
            const py = L.plinthH + yLift * S;

            const cup = makeMesh(`nest_egg_cup_${i + 1}`, cupGeo, matSinew);
            cup.position.set(px, py - 0.06 * S, pz);
            cup.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(cup);

            const eggGeo = makeSmoothBlob(rEggUnit * S, {
                wSeg: 10, hSeg: 10, amp: 0.06, freq: 2.4,
                scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: seed + 90 + i * 5
            });
            const egg = markNamedPart(makeMesh(`nest_egg_sac_${i + 1}`, eggGeo, matCore, false));
            egg.position.set(px, py + rEggUnit * S * 0.55, pz);
            egg.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
            animGroup.add(egg);
        }
        cupGeo.dispose();
    }

    // Tertiary: 6 Ground Creep Pustules & 4 Chitin Spurs along the outer plinth rim
    const pustuleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.1, seed: seed + 121 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const rPust = L.rPlinth * 0.80;
        const pust = makeMesh(`nest_pustule_${i + 1}`, pustuleGeo, i % 2 === 0 ? matFlesh : matSinew);
        pust.position.set(Math.cos(ang) * rPust, L.plinthH + 0.03 * S, Math.sin(ang) * rPust);
        animGroup.add(pust);
    }
    pustuleGeo.dispose();

    const spurPts = [
        [0, -0.05 * S],
        [0.08 * S, -0.05 * S],
        [0.06 * S, 0.10 * S],
        [0.03 * S, 0.24 * S],
        [0, 0.32 * S]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeLatheProfile(spurPts, 8));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.62;
        const rSpur = L.rPlinth * 0.72;
        const spur = makeMesh(`nest_chitin_spur_${i + 1}`, spurGeo, matBone);
        spur.position.set(Math.cos(ang) * rSpur, L.plinthH + 0.06 * S, Math.sin(ang) * rSpur);
        spur.rotation.y = -ang;
        spur.rotateZ(-0.42);
        animGroup.add(spur);
    }
    spurGeo.dispose();

    // Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.mawTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_nest_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(fleshMass, { name: 'col_nest_core', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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