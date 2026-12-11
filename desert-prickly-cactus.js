// Asset: desert_prickly_cactus | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'desert_prickly_cactus',
    name: 'Desert Prickly Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_bloom'],
    sceneTags: ['cactus', 'desert', 'arid', 'prickly', 'saguaro', 'foliage', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sonoran_jade', options: ['sonoran_jade', 'redrock_sage', 'moonlit_agave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.75, max: 3.15, step: 0.2 },
        armCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasBloomsAndCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sonoran Saguaro',
            values: { colorway: 'sonoran_jade', accentColor: '', trunkHeight: 2.35, armCount: 3, hasBloomsAndCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Desert Sprout',
            values: { colorway: 'redrock_sage', accentColor: '', trunkHeight: 1.75, armCount: 1, hasBloomsAndCluster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Canyon Giant',
            values: { colorway: 'sonoran_jade', accentColor: '#FF5E7E', trunkHeight: 3.15, armCount: 4, hasBloomsAndCluster: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Night-Bloom',
            values: { colorway: 'moonlit_agave', accentColor: '#00E5FF', trunkHeight: 2.55, armCount: 3, hasBloomsAndCluster: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Redrock Twin-Arm',
            values: { colorway: 'redrock_sage', accentColor: '#FFB347', trunkHeight: 2.15, armCount: 2, hasBloomsAndCluster: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['desert_sandstone_arch', 'arid_adobe_outpost', 'desert_oasis_palm', 'canyon_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sonoran_jade', 'redrock_sage', 'moonlit_agave'], 'sonoran_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.75, 3.15, 2.35);
    const armCount = clampInt(options.armCount, 1, 4, 3);
    const hasBloomsAndCluster = options.hasBloomsAndCluster !== undefined ? Boolean(options.hasBloomsAndCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, armCount, hasBloomsAndCluster, nightMode, scale: S });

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
            body: '#468E4D',
            rib: '#63AD5B',
            agave: '#3D7E5A',
            sand: '#E2BF82',
            rock: '#B86E4A',
            drift: '#9E7B54',
            spine: '#F4E8CF',
            petal: '#FF5E7E',
            glow: '#FFB830'
        },
        redrock_sage: {
            body: '#5A8755',
            rib: '#79A568',
            agave: '#4E7A56',
            sand: '#D99364',
            rock: '#9C4F38',
            drift: '#8C6746',
            spine: '#F2E1C4',
            petal: '#FF8C42',
            glow: '#FFD147'
        },
        moonlit_agave: {
            body: '#35746E',
            rib: '#4E948A',
            agave: '#2A5E63',
            sand: '#A69BB0',
            rock: '#6C647A',
            drift: '#756C7D',
            spine: '#E4ECF5',
            petal: '#B56BFF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sonoran_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.18 * S;
    const moundTopVal = plinthHVal + 0.14 * S;
    const trunkHVal = trunkHeight * S;

    const L = strictLayout({
        S,
        rPlinth: 1.16 * S,
        plinthH: plinthHVal,
        rMound: 0.96 * S,
        moundTopY: moundTopVal,
        trunkBaseY: moundTopVal - 0.06 * S,
        trunkH: trunkHVal,
        trunkTopY: moundTopVal - 0.06 * S + trunkHVal,
        rTrunk: 0.27 * S,
        rArm: 0.165 * S,
        armCount,
        hasBloomsAndCluster,
        rSpine: 0.011 * S
    });

    const matBody = makeMat('mat_cactus_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.02, aoMode: 'warm', microKind: 'bark', normalScale: 0.35, weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_cactus_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matAgave = makeMat('mat_cactus_agave', 'primary_surface', {
        color: pal.agave, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matSpine = makeMat('mat_cactus_spine', 'organic_skin', {
        color: pal.spine, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, aoMode: 'warm', microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_desert_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, aoMode: 'warm', microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDrift = makeMat('mat_desert_driftwood', 'wood_natural', {
        color: pal.drift, roughness: 0.78, metalness: 0.02, aoMode: 'warm', microKind: 'bark'
    });
    const matPetal = makeMat('mat_cactus_bloom_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.40, metalness: 0.02, aoMode: 'warm'
    });
    const matBloomCore = makeMat('mat_cactus_bloom_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sonoran_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cactus_body) matByName.mat_cactus_body.color.set(p.body);
        if (matByName.mat_cactus_rib) matByName.mat_cactus_rib.color.set(p.rib);
        if (matByName.mat_cactus_agave) matByName.mat_cactus_agave.color.set(p.agave);
        if (matByName.mat_cactus_spine) matByName.mat_cactus_spine.color.set(p.spine);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
        if (matByName.mat_desert_driftwood) matByName.mat_desert_driftwood.color.set(p.drift);
        if (matByName.mat_cactus_bloom_petal) matByName.mat_cactus_bloom_petal.color.set(p.petal);
        if (matByName.mat_cactus_bloom_core) {
            matByName.mat_cactus_bloom_core.color.set(g);
            setDayEmissive(matByName.mat_cactus_bloom_core, g, 0.20);
            setNightEmissive(matByName.mat_cactus_bloom_core, g, 1.55);
        }
    });

    // 1. Miniature Desert Sandstone Plinth & Sand Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, lodSeg(20, 12), [1.06, 1.0, 0.96]);
    const plinth = markNamedPart(makeMesh('desert_sandstone_plinth', plinthGeo, matRock));
    animGroup.add(plinth);

    const moundGeo = makeSmoothBlob(L.rMound, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.22, scaleZ: 0.96, seed: 17 });
    const sandMound = markNamedPart(makeMesh('desert_sand_mound', moundGeo, matSand));
    sandMound.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(sandMound);

    // 2. Hero Saguaro Cactus Trunk + Fluted Vertical Ribs
    const evalTrunkR = (u) => {
        if (u < 0.12) return L.rTrunk * (1.28 - (u / 0.12) * 0.30);
        if (u < 0.82) return L.rTrunk * (0.98 + Math.sin(((u - 0.12) / 0.70) * Math.PI) * 0.11);
        const capT = (u - 0.82) / 0.18;
        return L.rTrunk * 0.98 * Math.sqrt(Math.max(0, 1 - capT * capT));
    };

    const trunkProfile = [[0, 0]];
    const trunkSteps = 14;
    for (let i = 0; i <= trunkSteps; i++) {
        const u = i / trunkSteps;
        trunkProfile.push([Math.max(0, evalTrunkR(u)), u * L.trunkH]);
    }
    trunkProfile.push([0, L.trunkH]);
    const trunkGeo = makeLatheProfile(trunkProfile, lodSeg(18, 12));
    const trunkMesh = markNamedPart(makeMesh('cactus_main_trunk', trunkGeo, matBody));
    trunkMesh.position.set(0, L.trunkBaseY, 0);
    animGroup.add(trunkMesh);

    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rSpine * 1.15, 0.008 * S],
        [L.rSpine * 0.55, 0.042 * S],
        [0, 0.072 * S]
    ], lodSeg(6, 5));

    const placeSpineTuft = (prefix, pos, outDir) => {
        const upVec = new THREE.Vector3(0, 1, 0);
        const baseDir = new THREE.Vector3(outDir[0], outDir[1], outDir[2]).normalize();
        const tuftGrp = K.makeGroup(prefix);
        tuftGrp.position.set(pos[0], pos[1], pos[2]);
        for (let k = 0; k < 2; k++) {
            const splay = k === 0 ? 0.26 : -0.26;
            const d = baseDir.clone();
            d.y += splay;
            d.normalize();
            const sp = makeMesh(`${prefix}_n${k + 1}`, spineGeo, matSpine, false);
            sp.quaternion.setFromUnitVectors(upVec, d);
            sp.position.set(-baseDir.x * 0.008 * S, -baseDir.y * 0.008 * S, -baseDir.z * 0.008 * S);
            tuftGrp.add(sp);
        }
        animGroup.add(tuftGrp);
    };

    const ribCount = 8;
    for (let r = 0; r < ribCount; r++) {
        const ang = (r / ribCount) * Math.PI * 2 + 0.18;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ribPts = [];
        const ribRadii = [];
        for (let k = 0; k <= 9; k++) {
            const u = 0.03 + (k / 9) * 0.91;
            const rr = evalTrunkR(u) * 0.94;
            ribPts.push([ca * rr, L.trunkBaseY + u * L.trunkH, sa * rr]);
            ribRadii.push(0.046 * S * (u > 0.85 ? 0.72 : 1.0));
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(10, 8), lodSeg(6, 5), { capEnds: true });
        const ribMesh = makeMesh(`cactus_trunk_rib_${r + 1}`, ribGeo, matRib);
        animGroup.add(ribMesh);

        const spineTiers = r % 2 === 0 ? [0.28, 0.56, 0.82] : [0.42, 0.70];
        for (let ti = 0; ti < spineTiers.length; ti++) {
            const u = spineTiers[ti];
            const rr = evalTrunkR(u) + 0.032 * S;
            placeSpineTuft(`trunk_spine_${r + 1}_${ti + 1}`, [ca * rr, L.trunkBaseY + u * L.trunkH, sa * rr], [ca, 0.18, sa]);
        }
    }

    // Helper for sculpted vinyl desert crown blossom
    const petalGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.42, seed: 31 });
    const coreGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 42 });
    const calyxGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0.01 * S],
        [0.068 * S, 0.048 * S],
        [0.055 * S, 0.062 * S],
        [0, 0.055 * S]
    ], lodSeg(8, 6));

    const mountDesertBlossom = (name, pos, scaleMul = 1.0, tiltZ = 0) => {
        const bGrp = K.makeGroup(name);
        bGrp.position.set(pos[0], pos[1], pos[2]);
        bGrp.rotation.z = tiltZ;
        bGrp.scale.setScalar(scaleMul);

        const calyx = makeMesh(`${name}_calyx`, calyxGeo, matRib);
        bGrp.add(calyx);

        for (let p = 0; p < 5; p++) {
            const a = (p / 5) * Math.PI * 2;
            const pet = makeMesh(`${name}_petal_${p + 1}`, petalGeo, matPetal);
            pet.position.set(Math.cos(a) * 0.068 * S, 0.068 * S, Math.sin(a) * 0.068 * S);
            pet.rotation.set(0, -a + Math.PI * 0.5, 0.58);
            bGrp.add(pet);
        }

        const core = makeMesh(`${name}_core`, coreGeo, matBloomCore, false);
        core.position.set(0, 0.072 * S, 0);
        bGrp.add(core);
        animGroup.add(bGrp);
    };

    // 3. Asymmetric Saguaro Arms (1..4 via armCount knob)
    const ARM_SPECS = [
        { azDeg: 18, hFrac: 0.46, outLen: 0.54, riseH: 0.86, rScale: 1.00 },
        { azDeg: 188, hFrac: 0.34, outLen: 0.48, riseH: 0.76, rScale: 0.92 },
        { azDeg: -102, hFrac: 0.56, outLen: 0.44, riseH: 0.64, rScale: 0.84 },
        { azDeg: 78, hFrac: 0.66, outLen: 0.38, riseH: 0.48, rScale: 0.78 }
    ];

    const armTips = [];
    for (let i = 0; i < L.armCount; i++) {
        const spec = ARM_SPECS[i];
        const az = (spec.azDeg * Math.PI) / 180;
        const ca = Math.cos(az), sa = Math.sin(az);
        const startY = L.trunkBaseY + L.trunkH * spec.hFrac;
        const outD = spec.outLen * S;
        const rise = spec.riseH * S;
        const rA = L.rArm * spec.rScale;

        const armPts = [
            [ca * (L.rTrunk * 0.42), startY, sa * (L.rTrunk * 0.42)],
            [ca * (L.rTrunk + outD * 0.45), startY - 0.03 * S, sa * (L.rTrunk + outD * 0.45)],
            [ca * (L.rTrunk + outD * 0.92), startY + rise * 0.14, sa * (L.rTrunk + outD * 0.92)],
            [ca * (L.rTrunk + outD), startY + rise * 0.54, sa * (L.rTrunk + outD)],
            [ca * (L.rTrunk + outD * 0.98), startY + rise, sa * (L.rTrunk + outD * 0.98)]
        ];
        const armRadii = [rA * 0.82, rA * 0.86, rA * 1.02, rA * 1.04, rA * 0.86];
        const armGeo = makeTaperedTube(armPts, armRadii, lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
        const armMesh = markNamedPart(makeMesh(`cactus_arm_${i + 1}`, armGeo, matBody));
        animGroup.add(armMesh);

        const tipPos = armPts[armPts.length - 1];
        const domeGeo = makeSmoothBlob(rA * 0.88, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 50 + i });
        const domeMesh = makeMesh(`cactus_arm_cap_${i + 1}`, domeGeo, matBody);
        domeMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
        animGroup.add(domeMesh);

        // 4 vertical mini-ribs along the upright forearm
        const elbowX = armPts[2][0], elbowY = armPts[2][1], elbowZ = armPts[2][2];
        for (let ar = 0; ar < 4; ar++) {
            const ra = az + (ar / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rca = Math.cos(ra), rsa = Math.sin(ra);
            const rOff = rA * 0.90;
            const aRibPts = [
                [elbowX + rca * rOff, elbowY + 0.04 * S, elbowZ + rsa * rOff],
                [tipPos[0] + rca * rOff, (elbowY + tipPos[1]) * 0.55, tipPos[2] + rsa * rOff],
                [tipPos[0] + rca * rOff * 0.82, tipPos[1] - 0.02 * S, tipPos[2] + rsa * rOff * 0.82]
            ];
            const aRibGeo = makeTaperedTube(aRibPts, [0.032 * S, 0.036 * S, 0.026 * S], lodSeg(6, 5), lodSeg(5, 4), { capEnds: true });
            animGroup.add(makeMesh(`cactus_arm_${i + 1}_rib_${ar + 1}`, aRibGeo, matRib));
        }

        placeSpineTuft(`arm_${i + 1}_spine_out`, [elbowX + ca * (rA + 0.02 * S), elbowY + rise * 0.25, elbowZ + sa * (rA + 0.02 * S)], [ca, 0.15, sa]);
        armTips.push([tipPos[0], tipPos[1] + rA * 0.72, tipPos[2]]);
    }

    // 4. Sculpted Desert Rocks, Agave Rosette & Arid Sunburst Marker Stone (Always present, clamped inside plinth)
    const rock1Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 71 })));
    const rock1 = markNamedPart(makeMesh('desert_boulder_back', rock1Geo, matRock));
    rock1.position.set(-0.46 * S, L.moundTopY + 0.04 * S, -0.42 * S);
    rock1.rotation.set(0.05, 0.42, -0.06);
    animGroup.add(rock1);

    const rock2Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: 0.68, scaleZ: 0.94, seed: 83 })));
    const rock2 = makeMesh('desert_boulder_side', rock2Geo, matRock);
    rock2.position.set(-0.66 * S, L.moundTopY - 0.01 * S, -0.14 * S);
    rock2.rotation.set(-0.04, 1.1, 0.05);
    animGroup.add(rock2);

    const markerStone = markNamedPart(makeMesh('desert_sunburst_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.13 * S, 0.03 * S, 2, 2.4, 0.90)), matRock));
    markerStone.position.set(0.46 * S, L.moundTopY + 0.11 * S, 0.44 * S);
    markerStone.rotation.set(-0.06, -0.45, 0.04);
    animGroup.add(markerStone);

    const sunburstMat = makeCanvasDecal('mat_desert_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.rock, primaryColor: '#F4D58D', accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('desert_stele_motif', markerStone, sunburstMat, [0.20 * S, 0.20 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Chunky Vinyl Agave Rosette at Back-Right Base (enhances back_34 & top_down)
    const agaveBaseX = 0.44 * S, agaveBaseZ = -0.44 * S;
    for (let b = 0; b < 6; b++) {
        const ba = (b / 6) * Math.PI * 2 + 0.3;
        const bca = Math.cos(ba), bsa = Math.sin(ba);
        const bladePts = [
            [agaveBaseX, L.moundTopY - 0.03 * S, agaveBaseZ],
            [agaveBaseX + bca * 0.13 * S, L.moundTopY + 0.12 * S, agaveBaseZ + bsa * 0.13 * S],
            [agaveBaseX + bca * 0.26 * S, L.moundTopY + 0.16 * S, agaveBaseZ + bsa * 0.26 * S]
        ];
        const bladeGeo = makeTaperedTube(bladePts, [0.044 * S, 0.034 * S, 0.009 * S], lodSeg(6, 5), lodSeg(5, 4), { profile: 'ribbon', aspect: 0.48, capEnds: true });
        animGroup.add(makeMesh(`desert_agave_blade_${b + 1}`, bladeGeo, matAgave));
    }

    // 5. Optional Hero Prickly Pear Cluster, Crown Blossoms & Sun-Bleached Driftwood
    if (L.hasBloomsAndCluster) {
        // Crown blossom on main trunk + first 2 arm tips
        mountDesertBlossom('cactus_crown_bloom_main', [0.02 * S, L.trunkTopY - 0.03 * S, 0.02 * S], 1.15, -0.08);
        for (let ai = 0; ai < Math.min(2, armTips.length); ai++) {
            mountDesertBlossom(`cactus_arm_bloom_${ai + 1}`, armTips[ai], 0.88, ai === 0 ? 0.12 : -0.10);
        }

        // Prickly Pear (Opuntia) 3-pad cluster at front-left base (asymmetric focal accent)
        const pad1Geo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.96, scaleY: 1.24, scaleZ: 0.36, seed: 101 });
        const pad1 = markNamedPart(makeMesh('prickly_pear_pad_1', pad1Geo, matBody));
        pad1.position.set(-0.48 * S, L.moundTopY + 0.14 * S, 0.38 * S);
        pad1.rotation.set(0.08, 0.42, 0.14);
        animGroup.add(pad1);

        const pad2Geo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.94, scaleY: 1.22, scaleZ: 0.36, seed: 109 });
        const pad2 = makeMesh('prickly_pear_pad_2', pad2Geo, matRib);
        pad2.position.set(-0.62 * S, L.moundTopY + 0.38 * S, 0.34 * S);
        pad2.rotation.set(-0.06, 0.65, 0.36);
        animGroup.add(pad2);

        const pad3Geo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.36, seed: 117 });
        const pad3 = makeMesh('prickly_pear_pad_3', pad3Geo, matBody);
        pad3.position.set(-0.34 * S, L.moundTopY + 0.36 * S, 0.46 * S);
        pad3.rotation.set(0.10, 0.18, -0.28);
        animGroup.add(pad3);

        mountDesertBlossom('prickly_pear_bloom', [-0.66 * S, L.moundTopY + 0.54 * S, 0.32 * S], 0.78, 0.20);

        // Sun-bleached driftwood root tucked inside plinth front edge
        const driftPts = [
            [-0.14 * S, L.moundTopY - 0.02 * S, 0.54 * S],
            [0.06 * S, L.moundTopY + 0.05 * S, 0.62 * S],
            [0.24 * S, L.moundTopY + 0.01 * S, 0.56 * S]
        ];
        const driftGeo = makeTaperedTube(driftPts, [0.052 * S, 0.040 * S, 0.022 * S], lodSeg(8, 6), lodSeg(6, 5), { capEnds: true });
        animGroup.add(makeMesh('desert_driftwood_root', driftGeo, matDrift));

        // Grounded desert pebbles
        const pebGeo = makeSmoothBlob(0.065 * S, { wSeg: 7, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 131 });
        for (const [pi, px, pz] of [[1, 0.16 * S, -0.58 * S], [2, -0.18 * S, 0.64 * S], [3, 0.68 * S, 0.08 * S]]) {
            const peb = makeMesh(`desert_pebble_${pi}`, pebGeo, matRock);
            peb.position.set(px, L.moundTopY - 0.02 * S, pz);
            peb.rotation.y = rand() * Math.PI;
            animGroup.add(peb);
        }
        pebGeo.dispose();
    }

    spineGeo.dispose();
    petalGeo.dispose();
    coreGeo.dispose();
    calyxGeo.dispose();

    // 6. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.trunkTopY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_cactus_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_cactus_trunk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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