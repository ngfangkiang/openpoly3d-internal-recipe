// Asset: alien_tentacle_plant | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Exoplanet Bioluminescent Tentacle Flora Diorama (static_diorama)

export const meta = {
    id: 'alien_tentacle_plant',
    name: 'Alien Tentacle Plant',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'tentacle', 'plant', 'flora', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_violet', options: ['biolum_violet', 'venom_emerald', 'plasma_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plantHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.8, step: 0.1 },
        tentacleCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSporeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Biolum Violet Bloom', values: { colorway: 'biolum_violet', accentColor: '', plantHeight: 2.1, tentacleCount: 5, hasSporeCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'biolum_violet', accentColor: '', plantHeight: 1.5, tentacleCount: 3, hasSporeCrown: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Apex Venom Elder', values: { colorway: 'venom_emerald', accentColor: '', plantHeight: 2.8, tentacleCount: 7, hasSporeCrown: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Nocturnal Plasma Glow', values: { colorway: 'plasma_coral', accentColor: '#00E5FF', plantHeight: 2.2, tentacleCount: 6, hasSporeCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barren Maw Stalker', values: { colorway: 'venom_emerald', accentColor: '#FF3B6B', plantHeight: 2.4, tentacleCount: 4, hasSporeCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_spore_pod', 'alien_crystal_cluster', 'exoplanet_fungal_arch', 'alien_biolum_vine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_violet', 'venom_emerald', 'plasma_coral'], 'biolum_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plantHeight = clamp(options.plantHeight, 1.5, 2.8, 2.1);
    const tentacleCount = clampInt(options.tentacleCount, 3, 7, 5);
    const hasSporeCrown = options.hasSporeCrown !== undefined ? Boolean(options.hasSporeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plantHeight, tentacleCount, hasSporeCrown, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_violet: {
            soil: '#3D374A', moss: '#4C6B5C', bulb: '#5B3A7A', tentacle: '#7E4BA8',
            sucker: '#D8B8F2', chitin: '#2C2338', crystal: '#7AE7FF', glow: '#00E5FF'
        },
        venom_emerald: {
            soil: '#363E3D', moss: '#477A52', bulb: '#2B6E4F', tentacle: '#3F9E68',
            sucker: '#B8F2C6', chitin: '#1E332B', crystal: '#A6FF7A', glow: '#7CFF4D'
        },
        plasma_coral: {
            soil: '#42363E', moss: '#6B4E5C', bulb: '#963A56', tentacle: '#C94B68',
            sucker: '#FFD0B8', chitin: '#38202B', crystal: '#FFB870', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = plantHeight / 2.1;
    const L = strictLayout({
        S,
        hRatio,
        tentacleCount,
        hasSporeCrown,
        rPlinth: 0.84 * S,
        plinthH: 0.22 * S,
        rMoss: 0.72 * S,
        mossH: 0.08 * S,
        rBulb: 0.42 * S,
        bulbH: 0.68 * S * Math.pow(hRatio, 0.55),
        tentacleLen: 1.48 * S * hRatio,
        rTentacleBase: 0.115 * S,
        rTentacleTip: 0.024 * S,
        rCore: 0.13 * S,
        crownH: 0.56 * S * hRatio
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth', aoMode: 'warm'
    });
    const matBulb = makeMat('mat_plant_bulb', 'organic_skin', {
        color: pal.bulb, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matTentacle = makeMat('mat_tentacle_skin', 'primary_surface', {
        color: pal.tentacle, roughness: 0.40, metalness: 0.06,
        microKind: 'scales', aoMode: 'warm'
    });
    const matSucker = makeMat('mat_sucker_pad', 'secondary_trim', {
        color: pal.sucker, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matChitin = makeMat('mat_chitin_collar', 'stone_mineral', {
        color: pal.chitin, roughness: 0.66, metalness: 0.14,
        microKind: 'horn_bone'
    });
    const matCrystal = makeMat('mat_crystal_accent', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.72, clearcoatRoughness: 0.12
    });
    const matBiolum = makeMat('mat_biolum_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matBiolum, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_plant_bulb) matByName.mat_plant_bulb.color.set(p.bulb);
        if (matByName.mat_tentacle_skin) matByName.mat_tentacle_skin.color.set(p.tentacle);
        if (matByName.mat_sucker_pad) matByName.mat_sucker_pad.color.set(p.sucker);
        if (matByName.mat_chitin_collar) matByName.mat_chitin_collar.color.set(p.chitin);
        if (matByName.mat_crystal_accent) matByName.mat_crystal_accent.color.set(p.crystal);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_biolum_core, g, 0.35);
            setNightEmissive(matByName.mat_biolum_core, g, 1.55);
        }
    });

    // 1. Exoplanet Basalt Plinth & Stepped Moss Cushion
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.94, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('exoplanet_plinth', makeLatheProfile(plinthProfile, lodSeg(24, 14)), matSoil));
    animGroup.add(plinthMesh);

    const mossBaseY = L.plinthH - 0.015 * S;
    const mossProfile = [
        [0, 0],
        [L.rMoss, 0],
        [L.rMoss * 0.96, L.mossH * 0.55],
        [L.rMoss * 0.78, L.mossH],
        [0, L.mossH * 1.06]
    ];
    const mossMesh = markNamedPart(makeMesh('alien_moss_pad', makeLatheProfile(mossProfile, lodSeg(20, 12)), matMoss));
    mossMesh.position.set(0, mossBaseY, 0);
    animGroup.add(mossMesh);

    const groundY = mossBaseY + L.mossH * 0.85;

    // 2. Central Bulbous Plant Body, Maw Rim & Gripping Roots
    const bulbBaseY = groundY - 0.04 * S;
    const bulbProfile = [
        [0, 0],
        [L.rBulb * 0.88, 0],
        [L.rBulb * 1.06, L.bulbH * 0.24],
        [L.rBulb * 1.00, L.bulbH * 0.56],
        [L.rBulb * 0.74, L.bulbH * 0.84],
        [L.rBulb * 0.86, L.bulbH * 0.96],
        [L.rBulb * 0.62, L.bulbH * 1.02],
        [L.rBulb * 0.44, L.bulbH * 0.82],
        [0, L.bulbH * 0.78]
    ];
    const bulbMesh = markNamedPart(makeMesh('plant_central_bulb', makeLatheProfile(bulbProfile, lodSeg(22, 14)), matBulb));
    bulbMesh.position.set(0, bulbBaseY, 0);
    animGroup.add(bulbMesh);

    const mawLipY = bulbBaseY + L.bulbH * 0.95;
    const mawProfile = [
        [0, 0],
        [L.rBulb * 0.70, 0],
        [L.rBulb * 0.88, 0.06 * S],
        [L.rBulb * 0.74, 0.13 * S],
        [L.rBulb * 0.52, 0.09 * S],
        [0, 0.02 * S]
    ];
    const mawLip = markNamedPart(makeMesh('plant_maw_collar', makeLatheProfile(mawProfile, lodSeg(20, 12)), matChitin));
    mawLip.position.set(0, mawLipY - 0.04 * S, 0);
    animGroup.add(mawLip);

    // Gripping flared roots (1.6x root spread)
    const rootCount = 6;
    for (let i = 0; i < rootCount; i++) {
        const ang = (i / rootCount) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.22;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rStart = L.rBulb * 0.68;
        const rMid = L.rBulb * 1.24;
        const rEnd = L.rMoss * 0.90;
        const pts = [
            [ca * rStart, bulbBaseY + L.bulbH * 0.34, sa * rStart],
            [ca * (rStart + 0.12 * S), bulbBaseY + L.bulbH * 0.22, sa * (rStart + 0.12 * S)],
            [ca * rMid, groundY + 0.08 * S, sa * rMid],
            [ca * rEnd, mossBaseY + 0.01 * S, sa * rEnd]
        ];
        const rootGeo = makeTaperedTube(pts, [0.085 * S, 0.072 * S, 0.052 * S, 0.026 * S], lodSeg(10, 6), lodSeg(8, 6));
        const rootMesh = makeMesh(`plant_root_${i + 1}`, rootGeo, matChitin);
        animGroup.add(rootMesh);
    }

    // Armored chitin calyx sepals around bulb waist
    const sepalCount = 6;
    const sepalGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.55, scaleZ: 0.42 }));
    for (let i = 0; i < sepalCount; i++) {
        const ang = (i / sepalCount) * Math.PI * 2 + 0.52;
        const sep = makeMesh(`bulb_chitin_sepal_${i + 1}`, sepalGeo, matChitin);
        const rSep = L.rBulb * 0.92;
        sep.position.set(Math.cos(ang) * rSep, bulbBaseY + L.bulbH * 0.44, Math.sin(ang) * rSep);
        sep.rotation.set(0, -ang + Math.PI * 0.5, 0);
        sep.rotateX(-0.34 + (rand() - 0.5) * 0.08);
        animGroup.add(sep);
    }
    sepalGeo.dispose();

    // 3. Central Pulsing Bioluminescent Core Pivot
    const coreY = mawLipY + 0.14 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.75 }
    }));
    const coreOrb = markNamedPart(makeMesh('biolum_heart_orb', makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 10, amp: 0.06, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0 }), matBiolum, false));
    corePivot.add(coreOrb);

    // 4. Sculpted Sinuous Tentacles with Suction Cups & Glowing Tip Bulbs
    const suckerProfile = [
        [0, 0],
        [0.036 * S, 0],
        [0.044 * S, 0.016 * S],
        [0.032 * S, 0.028 * S],
        [0.018 * S, 0.018 * S],
        [0, 0.014 * S]
    ];
    const suckerGeo = makeLatheProfile(suckerProfile, lodSeg(10, 6));
    const tipBulbGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.92, scaleY: 1.28, scaleZ: 0.92 });
    const tipCapGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1 });

    let maxTipY = coreY + L.rCore;
    for (let t = 0; t < tentacleCount; t++) {
        const baseAng = (t / tentacleCount) * Math.PI * 2 + 0.18;
        const twistAng = (t % 2 === 0 ? 1 : -1) * (0.28 + rand() * 0.18);
        const reachScale = 0.88 + (t % 3) * 0.12;
        const hScale = 0.86 + ((t * 2) % 3) * 0.14;
        const tLen = L.tentacleLen * hScale;

        const p0 = [
            Math.cos(baseAng) * (L.rBulb * 0.54),
            bulbBaseY + L.bulbH * 0.62,
            Math.sin(baseAng) * (L.rBulb * 0.54)
        ];
        const p1 = [
            Math.cos(baseAng + twistAng * 0.25) * (L.rBulb * 1.18 * reachScale),
            bulbBaseY + L.bulbH * 0.82 + tLen * 0.26,
            Math.sin(baseAng + twistAng * 0.25) * (L.rBulb * 1.18 * reachScale)
        ];
        const p2 = [
            Math.cos(baseAng + twistAng * 0.72) * (L.rBulb * 1.62 * reachScale),
            bulbBaseY + L.bulbH * 0.86 + tLen * 0.62,
            Math.sin(baseAng + twistAng * 0.72) * (L.rBulb * 1.62 * reachScale)
        ];
        const p3 = [
            Math.cos(baseAng + twistAng * 1.05) * (L.rBulb * 1.12 * reachScale),
            bulbBaseY + L.bulbH * 0.88 + tLen * 0.94,
            Math.sin(baseAng + twistAng * 1.05) * (L.rBulb * 1.12 * reachScale)
        ];
        const p4 = [
            Math.cos(baseAng + twistAng * 0.85) * (L.rBulb * 1.38 * reachScale),
            bulbBaseY + L.bulbH * 0.84 + tLen * 1.04,
            Math.sin(baseAng + twistAng * 0.85) * (L.rBulb * 1.38 * reachScale)
        ];
        if (p4[1] > maxTipY) maxTipY = p4[1];

        const radii = [
            L.rTentacleBase * 1.08,
            L.rTentacleBase * 0.86,
            L.rTentacleBase * 0.62,
            L.rTentacleBase * 0.38,
            L.rTentacleTip
        ];
        const tentGeo = makeTaperedTube([p0, p1, p2, p3, p4], radii, lodSeg(16, 10), lodSeg(10, 8));
        const tentMesh = markNamedPart(makeMesh(`alien_tentacle_${t + 1}`, tentGeo, matTentacle));
        animGroup.add(tentMesh);

        // Raised suction cups along the inner curve
        const curvePts = [p1, p2, p3];
        const curveRads = [L.rTentacleBase * 0.78, L.rTentacleBase * 0.56, L.rTentacleBase * 0.36];
        for (let sc = 0; sc < 3; sc++) {
            const cp = curvePts[sc];
            const inDir = new THREE.Vector3(-cp[0], 0.25 * S, -cp[2]).normalize();
            const sMesh = makeMesh(`tentacle_${t + 1}_sucker_${sc + 1}`, suckerGeo, matSucker);
            const sOff = curveRads[sc] * 0.82;
            sMesh.position.set(cp[0] + inDir.x * sOff, cp[1] + inDir.y * sOff, cp[2] + inDir.z * sOff);
            sMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), inDir);
            const scScale = 1.0 - sc * 0.18;
            sMesh.scale.set(scScale, scScale, scScale);
            animGroup.add(sMesh);
        }

        // Bioluminescent tip bulb + chitin calyx cap
        const tipDir = new THREE.Vector3(p4[0] - p3[0], p4[1] - p3[1], p4[2] - p3[2]).normalize();
        const tipCap = makeMesh(`tentacle_${t + 1}_tip_cap`, tipCapGeo, matChitin);
        tipCap.position.set(p4[0] - tipDir.x * 0.012 * S, p4[1] - tipDir.y * 0.012 * S, p4[2] - tipDir.z * 0.012 * S);
        tipCap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tipDir);
        animGroup.add(tipCap);

        const tipBulb = makeMesh(`tentacle_${t + 1}_glow_bulb`, tipBulbGeo, matBiolum, false);
        tipBulb.position.set(p4[0] + tipDir.x * 0.036 * S, p4[1] + tipDir.y * 0.036 * S, p4[2] + tipDir.z * 0.036 * S);
        tipBulb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tipDir);
        animGroup.add(tipBulb);
    }
    suckerGeo.dispose();
    tipBulbGeo.dispose();
    tipCapGeo.dispose();

    // 5. Optional Upper Spore Crown (Structure Knob)
    let crownTopY = maxTipY + 0.12 * S;
    if (hasSporeCrown) {
        const sporeOrbGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0 });
        for (let f = 0; f < 4; f++) {
            const ang = (f / 4) * Math.PI * 2 + 0.42;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const frondPts = [
                [ca * L.rBulb * 0.46, mawLipY, sa * L.rBulb * 0.46],
                [ca * L.rBulb * 0.74, mawLipY + L.crownH * 0.45, sa * L.rBulb * 0.74],
                [ca * L.rBulb * 0.42, mawLipY + L.crownH * 0.92, sa * L.rBulb * 0.42],
                [ca * L.rBulb * 0.22, mawLipY + L.crownH * 1.12, sa * L.rBulb * 0.22]
            ];
            const frondGeo = makeTaperedTube(frondPts, [0.062 * S, 0.074 * S, 0.048 * S, 0.016 * S], lodSeg(12, 8), lodSeg(8, 6), {
                profile: 'ribbon', aspect: 0.42, normalHint: [ca, 0.35, sa]
            });
            const frondMesh = markNamedPart(makeMesh(`crown_petal_frond_${f + 1}`, frondGeo, matBulb));
            animGroup.add(frondMesh);
        }

        for (let st = 0; st < 3; st++) {
            const ang = (st / 3) * Math.PI * 2 + 1.05;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const stH = L.crownH * (1.05 + st * 0.14);
            const tipPos = [ca * (0.24 * S), mawLipY + stH, sa * (0.24 * S)];
            if (tipPos[1] + 0.08 * S > crownTopY) crownTopY = tipPos[1] + 0.08 * S;
            const stalkPts = [
                [ca * 0.09 * S, coreY - 0.04 * S, sa * 0.09 * S],
                [ca * 0.18 * S, mawLipY + stH * 0.54, sa * 0.18 * S],
                tipPos
            ];
            const stalkGeo = makeTaperedTube(stalkPts, [0.028 * S, 0.022 * S, 0.016 * S], lodSeg(10, 6), lodSeg(6, 6));
            animGroup.add(makeMesh(`spore_stamen_${st + 1}`, stalkGeo, matSucker));
            const sOrb = makeMesh(`spore_lantern_${st + 1}`, sporeOrbGeo, matBiolum, false);
            sOrb.position.set(tipPos[0], tipPos[1] + 0.02 * S, tipPos[2]);
            animGroup.add(sOrb);
        }
        sporeOrbGeo.dispose();
    }

    // 6. Hero Asymmetry & 4-View Diorama Accents (Basalt Rocks, Crystals, Mini-Mushrooms & Relic Plaque)
    const rockSpecs = [
        { x: -0.48 * S, z: -0.34 * S, r: 0.18 * S, sx: 1.2, sy: 0.78, sz: 1.05, ry: 0.4 },
        { x: 0.50 * S, z: -0.28 * S, r: 0.15 * S, sx: 1.15, sy: 0.85, sz: 0.95, ry: 1.2 },
        { x: -0.36 * S, z: 0.46 * S, r: 0.13 * S, sx: 1.1, sy: 0.72, sz: 1.15, ry: 2.1 },
        { x: 0.22 * S, z: -0.54 * S, r: 0.14 * S, sx: 1.25, sy: 0.70, sz: 0.95, ry: 0.8 }
    ];
    for (let ri = 0; ri < rockSpecs.length; ri++) {
        const rk = rockSpecs[ri];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 100 + ri * 17
        })));
        const rMesh = makeMesh(`exoplanet_rock_${ri + 1}`, rGeo, matSoil);
        rMesh.position.set(rk.x, mossBaseY + rk.r * rk.sy * 0.48, rk.z);
        rMesh.rotation.y = rk.ry;
        animGroup.add(rMesh);
    }

    // Asymmetric alien crystal cluster (left-rear +X, -Z)
    const crystalSpecs = [
        { x: 0.48 * S, z: -0.14 * S, r: 0.078 * S, h: 0.36 * S, rx: -0.18, rz: -0.22 },
        { x: 0.58 * S, z: -0.02 * S, r: 0.056 * S, h: 0.24 * S, rx: 0.14, rz: -0.34 },
        { x: 0.42 * S, z: -0.26 * S, r: 0.052 * S, h: 0.22 * S, rx: -0.28, rz: -0.12 }
    ];
    for (let ci = 0; ci < crystalSpecs.length; ci++) {
        const cr = crystalSpecs[ci];
        const cProf = [[0, 0], [cr.r, 0], [cr.r * 0.82, cr.h * 0.74], [0, cr.h]];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProf, 6)));
        const cMesh = markNamedPart(makeMesh(`alien_crystal_${ci + 1}`, cGeo, matCrystal));
        cMesh.position.set(cr.x, mossBaseY + 0.02 * S, cr.z);
        cMesh.rotation.set(cr.rx, ci * 0.9, cr.rz);
        animGroup.add(cMesh);
    }

    // Asymmetric glowing mini-spore mushrooms (right-front -X, +Z)
    const mushSpecs = [
        { x: -0.44 * S, z: 0.28 * S, h: 0.20 * S, rCap: 0.095 * S, tiltZ: 0.14 },
        { x: -0.54 * S, z: 0.14 * S, h: 0.14 * S, rCap: 0.068 * S, tiltZ: 0.24 }
    ];
    for (let mi = 0; mi < mushSpecs.length; mi++) {
        const ms = mushSpecs[mi];
        const stemGeo = makeTaperedTube([[0, 0, 0], [ms.tiltZ * 0.06 * S, ms.h * 0.55, 0], [ms.tiltZ * 0.10 * S, ms.h, 0]], [0.024 * S, 0.018 * S, 0.015 * S], 6, 6);
        const stem = makeMesh(`mini_mush_stem_${mi + 1}`, stemGeo, matSucker);
        stem.position.set(ms.x, groundY - 0.02 * S, ms.z);
        animGroup.add(stem);

        const capProf = [[0, 0], [ms.rCap, 0], [ms.rCap * 0.92, ms.rCap * 0.45], [ms.rCap * 0.45, ms.rCap * 0.72], [0, ms.rCap * 0.78]];
        const capMesh = makeMesh(`mini_mush_cap_${mi + 1}`, makeLatheProfile(capProf, 12), matBiolum, false);
        capMesh.position.set(ms.x + ms.tiltZ * 0.10 * S, groundY - 0.02 * S + ms.h - 0.01 * S, ms.z);
        capMesh.rotation.z = -ms.tiltZ;
        animGroup.add(capMesh);
    }

    // Carved exoplanet survey marker stone with 512px bioluminescent glyph decal (front-right +X, +Z)
    const tabletMesh = markNamedPart(makeMesh('exoplanet_glyph_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.10 * S, 0.022 * S, 2, 2.4, 0.88)), matChitin));
    tabletMesh.position.set(0.38 * S, groundY + 0.11 * S, 0.46 * S);
    tabletMesh.rotation.set(-0.14, 0.48, 0.04);
    animGroup.add(tabletMesh);

    const glyphMat = makeCanvasDecal('mat_exoplanet_glyph', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.26, h * 0.66);
        ctx2d.lineTo(w * 0.5, h * 0.46);
        ctx2d.lineTo(w * 0.74, h * 0.66);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('exoplanet_glyph_decal', tabletMesh, glyphMat, [0.16 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: tabletMesh
    });

    // 7. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });
    addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_exoplanet_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([bulbMesh, mawLip], { name: 'col_plant_bulb', type: 'capsule', parentNode: animGroup, layer: 'foliage', pad: 0.08 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}