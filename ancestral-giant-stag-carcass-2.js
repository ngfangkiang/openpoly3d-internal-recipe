// Asset: ancestral_giant_stag_carcass | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Monumental resting stag skeleton diorama with colossal branching antlers, forest overgrowth, and optional spirit shrine.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'ancestral_giant_stag_carcass',
    name: 'Ancestral Giant Stag Carcass',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'night_glow', 'equippable_sockets'],
    sceneTags: ['stag', 'carcass', 'skeleton', 'ancestral', 'relic', 'forest', 'fantasy', 'elven', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_moss', options: ['ivory_moss', 'glacial_bone', 'amber_fossil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antlerSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSpiritShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Moss Relic', values: { colorway: 'ivory_moss', accentColor: '', antlerSpan: 1.0, hasSpiritShrine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Remains', values: { colorway: 'ivory_moss', accentColor: '', antlerSpan: 0.8, hasSpiritShrine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Crown Monument', values: { colorway: 'amber_fossil', accentColor: '', antlerSpan: 1.25, hasSpiritShrine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit Lit Shrine', values: { colorway: 'glacial_bone', accentColor: '#00E5FF', antlerSpan: 1.1, hasSpiritShrine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Grand Bare Antlers', values: { colorway: 'amber_fossil', accentColor: '#FF9E2C', antlerSpan: 1.2, hasSpiritShrine: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_forest_waystone', 'ancient_mossy_spirit_tree', 'bioluminescent_mushroom_grove', 'ancestral_stag_antler_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeBeveledExtrude, makeCreatureHeadLoft, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_moss', 'glacial_bone', 'amber_fossil'], 'ivory_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const antlerSpan = clamp(options.antlerSpan, 0.8, 1.25, 1.0);
    const hasSpiritShrine = options.hasSpiritShrine !== undefined ? Boolean(options.hasSpiritShrine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, antlerSpan, hasSpiritShrine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_moss: {
            bone: '#E8DFCE', antler: '#CFC1A8', marrow: '#7D7262',
            moss: '#4D8F44', mossLight: '#68AC56', soil: '#4E433A',
            stone: '#747D84', bark: '#5C402B', glow: '#00E5FF'
        },
        glacial_bone: {
            bone: '#DFE8F0', antler: '#BAC8D6', marrow: '#657587',
            moss: '#4C8A7A', mossLight: '#69AD9A', soil: '#46525E',
            stone: '#6B7B8C', bark: '#4B525C', glow: '#5CE1FF'
        },
        amber_fossil: {
            bone: '#DEC7A0', antler: '#B89464', marrow: '#6E5338',
            moss: '#7E7A38', mossLight: '#A29848', soil: '#4D3C2C',
            stone: '#7A7165', bark: '#573A22', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        A: antlerSpan,
        plinthW: 4.6 * S,
        plinthH: 0.28 * S,
        plinthD: 5.2 * S,
        capInset: 0.14 * S,
        capH: 0.09 * S,
        groundY: 0.30 * S,
        headLen: 1.02 * S,
        craniumW: 0.54 * S,
        craniumH: 0.46 * S,
        skullX: 0.14 * S,
        skullY: 0.82 * S,
        skullZ: 1.44 * S,
        hasSpiritShrine
    });

    const matBone = makeMat('mat_stag_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.76, metalness: 0.02,
        microKind: 'horn_bone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAntler = makeMat('mat_stag_antler', 'secondary_trim', {
        color: pal.antler, roughness: 0.66, metalness: 0.04,
        microKind: 'horn_bone', weathering: 'subtle'
    });
    const matMarrow = makeMat('mat_stag_marrow', 'secondary_trim', {
        color: pal.marrow, roughness: 0.88, metalness: 0.02
    });
    const matSoil = makeMat('mat_stag_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_stag_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_stag_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matMossLight = makeMat('mat_stag_moss_light', 'primary_surface', {
        color: pal.mossLight, roughness: 0.80, metalness: 0.02
    });
    const matBark = makeMat('mat_stag_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_stag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_stag_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSpiritGlow = makeMat('mat_stag_spirit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matSpiritGlow, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.moss, tipColor: pal.mossLight
    });
    const matFern = makeMat('mat_stag_fern', 'cloth_accent', {
        map: fernTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stag_bone) matByName.mat_stag_bone.color.set(p.bone);
        if (matByName.mat_stag_antler) matByName.mat_stag_antler.color.set(p.antler);
        if (matByName.mat_stag_marrow) matByName.mat_stag_marrow.color.set(p.marrow);
        if (matByName.mat_stag_soil) matByName.mat_stag_soil.color.set(p.soil);
        if (matByName.mat_stag_stone) matByName.mat_stag_stone.color.set(p.stone);
        if (matByName.mat_stag_moss) matByName.mat_stag_moss.color.set(p.moss);
        if (matByName.mat_stag_moss_light) matByName.mat_stag_moss_light.color.set(p.mossLight);
        if (matByName.mat_stag_bark) matByName.mat_stag_bark.color.set(p.bark);
        if (matByName.mat_stag_spirit_glow) {
            matByName.mat_stag_spirit_glow.color.set(g);
            setDayEmissive(matByName.mat_stag_spirit_glow, g, 0.36);
            setNightEmissive(matByName.mat_stag_spirit_glow, g, 1.55);
        }
    });

    // 1. Diorama Plinth, Earth Burial Mound & Perimeter Boulders
    const plinth = markNamedPart(makeMesh(
        'stag_diorama_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.22 * S, 2, 2.4),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const mossCap = makeMesh(
        'stag_plinth_moss_cap',
        makeRoundedBox(L.plinthW - L.capInset * 2, L.capH, L.plinthD - L.capInset * 2, 0.16 * S, 2, 2.45),
        matMoss
    );
    mossCap.position.set(0, L.plinthH + L.capH * 0.5 - 0.025 * S, 0);
    animGroup.add(mossCap);

    const earthMound = markNamedPart(makeMesh(
        'stag_burial_mound',
        makeSmoothBlob(1.42 * S, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.08, scaleY: 0.22, scaleZ: 1.55, seed: 11 }),
        matSoil
    ));
    earthMound.position.set(0, L.groundY + 0.02 * S, -0.10 * S);
    animGroup.add(earthMound);

    const skullCradleRock = makeMesh(
        'stag_skull_cradle_rock',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.56 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.58, scaleZ: 1.25, seed: 19 }))),
        matStone
    );
    skullCradleRock.position.set(L.skullX + 0.08 * S, L.groundY + 0.16 * S, L.skullZ + 0.22 * S);
    skullCradleRock.rotation.set(0.06, 0.34, -0.04);
    animGroup.add(skullCradleRock);

    const boulderSpecs = [
        [-1.62, -1.72, 0.44, 1.2, 0.72, 1.05, 21],
        [1.56, -1.48, 0.38, 1.1, 0.68, 1.18, 22],
        [1.68, 0.62, 0.42, 1.05, 0.64, 1.22, 23],
        [-1.64, 0.24, 0.36, 1.18, 0.62, 0.96, 24],
        [0.86, -2.02, 0.34, 1.25, 0.58, 1.02, 25]
    ];
    for (const [bi, [bx, bz, rB, sx, sy, sz, bSeed]] of boulderSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB * S, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed
        })));
        const rock = makeMesh(`stag_perimeter_rock_${bi + 1}`, bGeo, matStone);
        rock.position.set(bx * S, L.groundY + rB * sy * 0.42 * S, bz * S);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }

    // 2. Resting Spine, Pelvis, Vaulted Ribcage & Folded Limb Bones
    const ribcageGroup = makeGroup('stag_ribcage_group');
    animGroup.add(ribcageGroup);

    const spinePts = [
        [0.14 * S, L.groundY + 0.28 * S, -1.78 * S],
        [0.08 * S, L.groundY + 0.48 * S, -1.12 * S],
        [-0.02 * S, L.groundY + 0.80 * S, -0.45 * S],
        [-0.06 * S, L.groundY + 0.94 * S, 0.12 * S],
        [-0.04 * S, L.groundY + 0.84 * S, 0.68 * S],
        [0.05 * S, L.groundY + 0.66 * S, 1.12 * S],
        [L.skullX, L.skullY - 0.04 * S, L.skullZ]
    ];
    const spineRadii = [0.14 * S, 0.16 * S, 0.17 * S, 0.16 * S, 0.15 * S, 0.14 * S, 0.13 * S];
    const spineMesh = markNamedPart(makeMesh(
        'stag_vertebral_spine',
        makeTaperedTube(spinePts, spineRadii, 22, 10, { capEnds: true }),
        matBone
    ));
    ribcageGroup.add(spineMesh);

    const spineCurve = new THREE.CatmullRomCurve3(spinePts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const vertebraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.26 * S, 0.18 * S, 0.04 * S, 1, 2.4, 0.78));
    for (let v = 0; v < 9; v++) {
        const u = 0.08 + (v / 8) * 0.78;
        const pt = spineCurve.getPoint(u);
        const tan = spineCurve.getTangent(u);
        const vert = makeMesh(`stag_vertebra_crest_${v + 1}`, vertebraGeo, matBone);
        vert.position.set(pt.x, pt.y + 0.11 * S, pt.z);
        vert.rotation.set(-Math.atan2(tan.y, Math.max(0.01, tan.z)) * 0.5, Math.atan2(tan.x, tan.z), 0);
        ribcageGroup.add(vert);
    }
    vertebraGeo.dispose();

    const pelvisGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.28 * S },
        { op: 'add', a: [-0.46 * S, 0.12 * S, 0.16 * S], b: [0.46 * S, 0.12 * S, 0.16 * S], r: 0.18 * S },
        { op: 'add', pos: [-0.48 * S, 0.14 * S, 0.24 * S], r: 0.22 * S },
        { op: 'add', pos: [0.48 * S, 0.14 * S, 0.24 * S], r: 0.22 * S },
        { op: 'add', pos: [0, -0.06 * S, -0.22 * S], r: 0.18 * S }
    ], { resolution: 18, blend: 0.12 * S, noiseAmp: 0.012 * S, seed: 33 });
    const pelvisMesh = markNamedPart(makeMesh('stag_pelvis_sacrum', pelvisGeo, matBone));
    pelvisMesh.position.set(0.14 * S, L.groundY + 0.26 * S, -1.78 * S);
    pelvisMesh.rotation.set(-0.18, -0.10, 0.05);
    ribcageGroup.add(pelvisMesh);

    const ribZList = [-0.76, -0.48, -0.20, 0.08, 0.34, 0.58];
    const ribWidthScale = [0.76, 0.94, 1.04, 1.06, 0.95, 0.78];
    const ribArchBoost = [0.24, 0.36, 0.44, 0.46, 0.36, 0.24];
    for (const [ri, rzNorm] of ribZList.entries()) {
        const u = 0.22 + (ri / 5) * 0.46;
        const sp = spineCurve.getPoint(u);
        const wRib = ribWidthScale[ri] * 1.06 * S;
        const hRib = ribArchBoost[ri] * S;
        const rRib = (0.062 - ri * 0.003) * S;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const isBroken = ri === 2 && sgn === -1;
            const ribPts = isBroken
                ? [
                    [sp.x, sp.y - 0.04 * S, rzNorm * S],
                    [sp.x + sgn * wRib * 0.56, sp.y + hRib * 0.92, (rzNorm + 0.04) * S],
                    [sp.x + sgn * wRib * 0.88, sp.y + hRib * 0.38, (rzNorm + 0.09) * S]
                ]
                : [
                    [sp.x, sp.y - 0.04 * S, rzNorm * S],
                    [sp.x + sgn * wRib * 0.54, sp.y + hRib, (rzNorm + 0.04) * S],
                    [sp.x + sgn * wRib, sp.y + hRib * 0.16, (rzNorm + 0.10) * S],
                    [sp.x + sgn * wRib * 0.82, L.groundY - 0.06 * S, (rzNorm + 0.14) * S]
                ];
            const ribRadii = isBroken
                ? [rRib * 1.15, rRib, rRib * 0.72]
                : [rRib * 1.18, rRib, rRib * 0.88, rRib * 0.76];
            const ribMesh = makeMesh(
                `stag_rib_${ri + 1}_${sideTag}`,
                makeTaperedTube(ribPts, ribRadii, 12, 8, { capEnds: true }),
                matBone
            );
            if (ri === 2 && sgn === 1) markNamedPart(ribMesh);
            ribcageGroup.add(ribMesh);
        }
    }

    const scapPts2D = [[-0.24 * S, -0.32 * S], [0.22 * S, -0.28 * S], [0.30 * S, 0.24 * S], [-0.08 * S, 0.34 * S]];
    const scapGeo = makeBeveledExtrude(scapPts2D, 0.09 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.06 * S });
    for (const sgn of [-1, 1]) {
        const scap = makeMesh(`stag_scapula_${sgn > 0 ? 'l' : 'r'}`, scapGeo, matBone);
        scap.position.set(sgn * 0.88 * S, L.groundY + 0.42 * S, 0.52 * S);
        scap.rotation.set(0.18, sgn * -0.22, sgn * 0.36);
        ribcageGroup.add(scap);
    }
    scapGeo.dispose();

    const legBones = [
        ['stag_foreleg_bone_l', [[0.86 * S, L.groundY + 0.22 * S, 0.66 * S], [1.22 * S, L.groundY + 0.12 * S, 1.06 * S], [1.04 * S, L.groundY + 0.06 * S, 1.54 * S]], [0.095 * S, 0.068 * S, 0.075 * S]],
        ['stag_hindleg_bone_r', [[-0.56 * S, L.groundY + 0.24 * S, -1.62 * S], [-1.18 * S, L.groundY + 0.14 * S, -1.24 * S], [-1.02 * S, L.groundY + 0.06 * S, -0.68 * S]], [0.105 * S, 0.072 * S, 0.078 * S]]
    ];
    for (const [bName, bPts, bRadii] of legBones) {
        const legMesh = markNamedPart(makeMesh(bName, makeTaperedTube(bPts, bRadii, 12, 8, { capEnds: true }), matBone));
        ribcageGroup.add(legMesh);
    }

    // 3. Monumental Stag Skull & Colossal Branching Antlers
    const skullGroup = makeGroup('stag_skull_antlers_group');
    skullGroup.position.set(L.skullX, L.skullY, L.skullZ);
    skullGroup.rotation.set(0.22, 0.22, -0.06);
    animGroup.add(skullGroup);

    const skullGeo = makeCreatureHeadLoft({
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.22 * S,
        snoutH: 0.19 * S,
        snoutDrop: 0.14 * S,
        browRidge: 0.18,
        orbitIndent: 0.28,
        cheekboneFlare: 0.16,
        tubularSeg: 14,
        radialSeg: 14
    });
    const skullMesh = markNamedPart(makeMesh('stag_skull_cranium', skullGeo, matBone));
    skullGroup.add(skullMesh);

    const socketGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 0.96, scaleZ: 1.15, seed: 44 });
    for (const sgn of [-1, 1]) {
        const orb = makeMesh(`stag_eye_socket_${sgn > 0 ? 'l' : 'r'}`, socketGeo, matMarrow);
        orb.position.set(sgn * 0.19 * S, 0.04 * S, 0.24 * S);
        orb.rotation.y = sgn * 0.26;
        skullGroup.add(orb);
    }
    socketGeo.dispose();

    const nasalBridge = makeMesh(
        'stag_nasal_cavity',
        makeRoundedBox(0.11 * S, 0.08 * S, 0.22 * S, 0.03 * S, 1, 2.4),
        matMarrow
    );
    nasalBridge.position.set(0, -0.08 * S, 0.68 * S);
    nasalBridge.rotation.x = 0.24;
    skullGroup.add(nasalBridge);

    const jawPts = [
        [-0.18 * S, -0.16 * S, 0.08 * S],
        [-0.14 * S, -0.24 * S, 0.42 * S],
        [0, -0.26 * S, 0.74 * S],
        [0.14 * S, -0.24 * S, 0.42 * S],
        [0.18 * S, -0.16 * S, 0.08 * S]
    ];
    const jawMesh = markNamedPart(makeMesh('stag_lower_mandible', makeTaperedTube(jawPts, [0.068 * S, 0.060 * S, 0.056 * S, 0.060 * S, 0.068 * S], 14, 8, { capEnds: true }), matBone));
    skullGroup.add(jawMesh);

    const coronetGeo = makeLatheProfile([
        [0, -0.03 * S], [0.115 * S, -0.02 * S], [0.132 * S, 0.02 * S], [0.105 * S, 0.06 * S], [0, 0.07 * S]
    ], 12);

    const A = L.A;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const coronet = makeMesh(`stag_antler_coronet_${sideTag}`, coronetGeo, matAntler);
        coronet.position.set(sgn * 0.16 * S, 0.18 * S, 0.10 * S);
        coronet.rotation.set(-0.24, 0, -sgn * 0.52);
        skullGroup.add(coronet);

        const p0 = [sgn * 0.15 * S, 0.17 * S, 0.10 * S];
        const p1 = [sgn * 0.54 * S * A, 0.58 * S * A, 0.04 * S];
        const p2 = [sgn * 1.04 * S * A, 1.16 * S * A, -0.24 * S * A];
        const p3 = [sgn * 1.22 * S * A, 1.76 * S * A, -0.36 * S * A];
        const p4 = [sgn * 0.92 * S * A, 2.26 * S * A, -0.16 * S * A];

        const beamMesh = markNamedPart(makeMesh(
            `stag_antler_beam_${sideTag}`,
            makeTaperedTube([p0, p1, p2, p3, p4], [0.095 * S, 0.078 * S, 0.066 * S, 0.052 * S, 0.024 * S], 18, 9, { capEnds: true }),
            matAntler
        ));
        skullGroup.add(beamMesh);

        const tines = [
            // Brow tine forward
            [p1, [p1[0] + sgn * 0.06 * S * A, p1[1] + 0.12 * S * A, p1[2] + 0.36 * S * A], [p1[0] + sgn * 0.02 * S * A, p1[1] + 0.34 * S * A, p1[2] + 0.52 * S * A], [0.052 * S, 0.036 * S, 0.016 * S]],
            // Bez / Trez tine forward-up
            [p2, [p2[0] + sgn * 0.12 * S * A, p2[1] + 0.24 * S * A, p2[2] + 0.28 * S * A], [p2[0] + sgn * 0.08 * S * A, p2[1] + 0.56 * S * A, p2[2] + 0.38 * S * A], [0.048 * S, 0.032 * S, 0.015 * S]],
            // Outer royal fork
            [p3, [p3[0] + sgn * 0.26 * S * A, p3[1] + 0.22 * S * A, p3[2] - 0.10 * S * A], [p3[0] + sgn * 0.34 * S * A, p3[1] + 0.52 * S * A, p3[2] - 0.04 * S * A], [0.044 * S, 0.028 * S, 0.014 * S]],
            // Inner crown fork
            [p3, [p3[0] - sgn * 0.14 * S * A, p3[1] + 0.24 * S * A, p3[2] + 0.16 * S * A], [p3[0] - sgn * 0.20 * S * A, p3[1] + 0.50 * S * A, p3[2] + 0.28 * S * A], [0.040 * S, 0.026 * S, 0.014 * S]]
        ];
        for (const [ti, [ta, tb, tc, tRadii]] of tines.entries()) {
            const tineMesh = makeMesh(
                `stag_antler_tine_${sideTag}_${ti + 1}`,
                makeTaperedTube([ta, tb, tc], tRadii, 10, 7, { capEnds: true }),
                matAntler
            );
            skullGroup.add(tineMesh);
        }
    }
    coronetGeo.dispose();

    // 4. Forest Overgrowth: Gnarled Sapling Root, Moss Cushions & Ferns
    const rootPts = [
        [-0.78 * S, L.groundY - 0.04 * S, -0.78 * S],
        [-0.64 * S, L.groundY + 0.34 * S, -0.58 * S],
        [-0.36 * S, L.groundY + 0.82 * S, -0.32 * S],
        [0.14 * S, L.groundY + 1.18 * S, -0.08 * S],
        [0.48 * S, L.groundY + 1.38 * S, 0.12 * S]
    ];
    const rootMesh = markNamedPart(makeMesh(
        'stag_overgrown_sapling_root',
        makeTaperedTube(rootPts, [0.14 * S, 0.11 * S, 0.085 * S, 0.062 * S, 0.036 * S], 16, 8, { capEnds: true }),
        matBark
    ));
    animGroup.add(rootMesh);

    const canopyPuffs = [
        [0.46, 1.44, 0.14, 0.34, 1.15, 0.82, 1.10, true],
        [0.18, 1.32, -0.06, 0.28, 1.20, 0.78, 1.05, false],
        [-0.42, 0.96, -0.24, 0.26, 1.25, 0.72, 1.15, false],
        [-0.92, 1.06, -0.12, 0.22, 1.12, 0.78, 1.04, true],
        [0.12, 0.44, -1.78, 0.32, 1.35, 0.56, 1.20, false],
        [1.18, 0.14, 1.24, 0.28, 1.30, 0.52, 1.15, true]
    ];
    for (const [mi, [mx, my, mz, rM, sx, sy, sz, isLight]] of canopyPuffs.entries()) {
        const puff = makeMesh(
            `stag_moss_puff_${mi + 1}`,
            makeSmoothBlob(rM * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 60 + mi }),
            isLight ? matMossLight : matMoss
        );
        puff.position.set(mx * S, L.groundY + my * S, mz * S);
        animGroup.add(puff);
    }

    const fernSpots = [
        [1.12, 0.92, 0.52], [-1.18, 0.78, 0.46], [1.24, -0.82, 0.50],
        [-1.12, -1.16, 0.48], [0.56, 1.88, 0.42]
    ];
    for (const [fi, [fx, fz, fH]] of fernSpots.entries()) {
        const fern = makeGroundFoliageClump(`stag_fern_clump_${fi + 1}`, matFern, {
            blades: 6, width: fH * 0.9 * S, height: fH * S, tiltDeg: 38
        });
        fern.position.set(fx * S, L.groundY - 0.02 * S, fz * S);
        fern.rotation.y = rand() * Math.PI * 2;
        animGroup.add(fern);
    }

    // 5. Optional Ancestral Spirit Shrine (Structure Knob)
    if (L.hasSpiritShrine) {
        const altarPad = markNamedPart(makeMesh(
            'stag_spirit_altar_pad',
            makeLatheProfile([
                [0, 0], [0.52 * S, 0], [0.48 * S, 0.10 * S], [0.38 * S, 0.16 * S], [0, 0.16 * S]
            ], 14),
            matStone
        ));
        altarPad.position.set(0, L.groundY + 0.04 * S, -0.10 * S);
        animGroup.add(altarPad);

        const crystalSpecs = [
            [0, 0.14, -0.10, 0.14, 0.64, 0.04, 0.2, -0.05],
            [-0.18, 0.12, -0.22, 0.10, 0.42, -0.18, 0.9, 0.22],
            [0.19, 0.12, 0.02, 0.095, 0.38, 0.16, -0.6, -0.20]
        ];
        for (const [ci, [cx, cy, cz, rC, hC, rx, ry, rz]] of crystalSpecs.entries()) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rC * 0.85 * S, 0.02 * S], [rC * S, hC * 0.66 * S], [0, hC * S]
            ], 6)));
            const crystal = makeMesh(`stag_spirit_crystal_${ci + 1}`, cGeo, matSpiritGlow, false);
            crystal.position.set(cx * S, L.groundY + cy * S, cz * S);
            crystal.rotation.set(rx, ry, rz);
            if (ci === 0) markNamedPart(crystal);
            animGroup.add(crystal);
        }

        // Standing Elven Rune Stele (Asymmetric Hero Accent)
        const steleX = -1.52 * S, steleZ = 1.28 * S, steleH = 1.18 * S;
        const stele = markNamedPart(makeMesh(
            'stag_elven_rune_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, steleH, 0.24 * S, 0.05 * S, 2, 2.4, 0.84)),
            matStone
        ));
        stele.position.set(steleX, L.groundY + steleH * 0.5 - 0.04 * S, steleZ);
        stele.rotation.set(-0.04, 0.36, 0.03);
        animGroup.add(stele);

        const stelePlinth = makeMesh(
            'stag_stele_plinth',
            makeRoundedBox(0.72 * S, 0.18 * S, 0.38 * S, 0.04 * S, 2, 2.45),
            matStone
        );
        stelePlinth.position.set(steleX, L.groundY + 0.06 * S, steleZ);
        stelePlinth.rotation.y = 0.36;
        animGroup.add(stelePlinth);

        const runeDecalMat = makeCanvasDecal('mat_stag_elven_rune', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: glowHex, accentColor: '#E6D6A8', transparentBg: true
            });
        }, {
            width: 512, height: 512, roughness: 0.26, metalness: 0.12,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.32,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stag_stele_rune_decal', stele, runeDecalMat, [0.36 * S, 0.68 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Bioluminescent Forest Toadstools
        const stemGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.18 * S], [0, 0.22 * S]], 10);
        const capGeo = makeLatheProfile([
            [0, 0.16 * S], [0.15 * S, 0.17 * S], [0.14 * S, 0.24 * S], [0.08 * S, 0.30 * S], [0, 0.32 * S]
        ], 12);
        const shroomSpots = [
            [0.88, 0.22, 1.05], [1.04, 0.06, 0.78], [-0.94, 0.66, 0.92],
            [-0.78, -0.96, 0.85], [0.64, -1.26, 0.76]
        ];
        for (const [si, [sx, sz, sMul]] of shroomSpots.entries()) {
            const mGroup = makeGroup(`stag_mushroom_${si + 1}`);
            mGroup.position.set(sx * S, L.groundY - 0.01 * S, sz * S);
            mGroup.scale.setScalar(sMul);
            mGroup.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
            mGroup.add(makeMesh(`stag_shroom_stem_${si + 1}`, stemGeo, matBone));
            mGroup.add(makeMesh(`stag_shroom_cap_${si + 1}`, capGeo, matSpiritGlow, false));
            animGroup.add(mGroup);
        }
        stemGeo.dispose();
        capGeo.dispose();

        // Hanging Antler Spirit Charm (Parented to skullGroup for zero-floating continuity)
        const charmAnchor = [0.54 * S * A, 0.58 * S * A, 0.04 * S];
        const charmBottom = [0.54 * S * A, 0.16 * S * A, 0.04 * S];
        makeStrutBetween('stag_antler_charm_chain', charmAnchor, charmBottom, 0.014 * S, matIron, {
            parent: skullGroup, embed: 0.025 * S
        });
        const charmRing = markNamedPart(makeMesh(
            'stag_antler_charm_ring',
            makeLatheProfile([[0, -0.02 * S], [0.08 * S, -0.02 * S], [0.095 * S, 0.02 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12),
            matBrass
        ));
        charmRing.position.set(charmBottom[0], charmBottom[1] - 0.04 * S, charmBottom[2]);
        skullGroup.add(charmRing);

        const charmOrb = makeMesh(
            'stag_antler_charm_orb',
            bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.14 * S], [0.068 * S, -0.04 * S], [0.055 * S, 0.04 * S], [0, 0.08 * S]
            ], 6))),
            matSpiritGlow,
            false
        );
        charmOrb.position.set(charmBottom[0], charmBottom[1] - 0.12 * S, charmBottom[2]);
        skullGroup.add(charmOrb);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.groundY, L.plinthD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.groundY + 0.22 * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.groundY + 1.05 * S, -0.10 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_stag_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(ribcageGroup, { name: 'col_stag_ribcage', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(skullGroup, { name: 'col_stag_skull_antlers', type: 'box', parentNode: animGroup, layer: 'foliage' });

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