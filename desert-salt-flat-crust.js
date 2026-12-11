// Asset: desert_salt_flat_crust | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted polygonal evaporite salt crust diorama with pressure ridges, mineral brine pool, halite crystal spires, and desert survey stake.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'desert_salt_flat_crust',
    name: 'Desert Salt Flat Crust',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'mineral_brine_pool', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['desert', 'salt_flat', 'evaporite', 'crust', 'arid', 'terrain', 'geology', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'uyuni_ivory', options: ['uyuni_ivory', 'badwater_ochre', 'atacama_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crustSpread: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.25 },
        hasCrystalClusters: { type: 'boolean', group: 'structure', default: true },
        hasSurveyMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Uyuni Ivory Crust',
            values: { colorway: 'uyuni_ivory', accentColor: '', crustSpread: 2.1, hasCrystalClusters: true, hasSurveyMarker: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Alkali Patch',
            values: { colorway: 'badwater_ochre', accentColor: '', crustSpread: 1.6, hasCrystalClusters: false, hasSurveyMarker: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Atacama Rose Pan',
            values: { colorway: 'atacama_rose', accentColor: '', crustSpread: 2.6, hasCrystalClusters: true, hasSurveyMarker: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Twilight Brine Glow',
            values: { colorway: 'uyuni_ivory', accentColor: '#2EE6D6', crustSpread: 2.1, hasCrystalClusters: true, hasSurveyMarker: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Badwater Survey Outcrop',
            values: { colorway: 'badwater_ochre', accentColor: '#FF9E2C', crustSpread: 2.35, hasCrystalClusters: false, hasSurveyMarker: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_alkali_arch', 'arid_sandstone_monolith', 'desert_oasis_brine_spring', 'weathered_desert_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['uyuni_ivory', 'badwater_ochre', 'atacama_rose'], 'uyuni_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crustSpread = clamp(options.crustSpread, 1.6, 2.6, 2.1);
    const hasCrystalClusters = options.hasCrystalClusters !== undefined ? Boolean(options.hasCrystalClusters) : true;
    const hasSurveyMarker = options.hasSurveyMarker !== undefined ? Boolean(options.hasSurveyMarker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, crustSpread, hasCrystalClusters, hasSurveyMarker, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        uyuni_ivory: {
            bedrock: '#B8845A',
            subStrata: '#996A46',
            saltCrust: '#F2ECE2',
            saltAlt: '#E6DDD0',
            saltRidge: '#FAF6EE',
            brine: '#46B8C4',
            crystal: '#D8F1F4',
            rock: '#C99B72',
            wood: '#856548',
            scrub: '#8D8652',
            glow: '#2EE6D6'
        },
        badwater_ochre: {
            bedrock: '#A86E44',
            subStrata: '#875432',
            saltCrust: '#EAE0CE',
            saltAlt: '#DDD0B8',
            saltRidge: '#F5EFE2',
            brine: '#58A89C',
            crystal: '#E6DCC8',
            rock: '#B87B50',
            wood: '#73533A',
            scrub: '#7E7846',
            glow: '#FF9E2C'
        },
        atacama_rose: {
            bedrock: '#B6765C',
            subStrata: '#935943',
            saltCrust: '#F3E5DE',
            saltAlt: '#E9D5CC',
            saltRidge: '#FAF1EC',
            brine: '#52B4C8',
            crystal: '#F2D2D8',
            rock: '#C4836B',
            wood: '#7E5E49',
            scrub: '#8A7E56',
            glow: '#FF7EA8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.uyuni_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rSpread: crustSpread * 0.5 * S,
        subStrataH: 0.08 * S,
        bedrockH: 0.14 * S,
        plateH: 0.085 * S,
        plateStep: 0.014 * S,
        rCenterPlate: crustSpread * 0.21 * S,
        rOuterPlate: crustSpread * 0.175 * S,
        ringRadius: crustSpread * 0.305 * S,
        rRidge: 0.030 * S,
        poolX: crustSpread * 0.16 * S,
        poolZ: crustSpread * 0.14 * S,
        rPool: crustSpread * 0.145 * S,
        rockBaseX: -crustSpread * 0.26 * S,
        rockBaseZ: -crustSpread * 0.20 * S,
        stakeX: crustSpread * 0.33 * S,
        stakeZ: crustSpread * 0.22 * S,
        stakeH: 0.78 * S,
        centerTopY: (0.08 + 0.14 + 0.085) * S,
        hasCrystalClusters,
        hasSurveyMarker
    });

    const matBedrock = makeMat('mat_salt_bedrock', 'stone_mineral', {
        color: pal.bedrock,
        roughness: 0.90,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matSubStrata = makeMat('mat_salt_substrata', 'stone_mineral', {
        color: pal.subStrata,
        roughness: 0.92,
        metalness: 0.02
    });
    const matSaltCrust = makeMat('mat_salt_crust', 'stone_mineral', {
        color: pal.saltCrust,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matSaltAlt = makeMat('mat_salt_crust_alt', 'stone_mineral', {
        color: pal.saltAlt,
        roughness: 0.86,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matSaltRidge = makeMat('mat_salt_ridge', 'primary_surface', {
        color: pal.saltRidge,
        roughness: 0.72,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matBrine = makeMat('mat_salt_brine', 'glass_clear', {
        color: pal.brine,
        roughness: 0.10,
        metalness: 0.16,
        clearcoat: 0.68,
        clearcoatRoughness: 0.12
    });
    const matCrystal = makeMat('mat_halite_crystal', 'primary_surface', {
        color: pal.crystal,
        roughness: 0.16,
        metalness: 0.12,
        clearcoat: 0.55,
        clearcoatRoughness: 0.15
    });
    const matAlkaliRock = makeMat('mat_alkali_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.88,
        metalness: 0.02
    });
    const matWood = makeMat('mat_survey_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.02
    });
    const matIron = makeMat('mat_survey_iron', 'metal_hardware', {
        color: '#434A54',
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_survey_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matScrub = makeMat('mat_desert_scrub', 'cloth_accent', {
        color: pal.scrub,
        roughness: 0.88,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_brine_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const crustDecalMat = makeCanvasDecal('mat_salt_crack_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = 'rgba(150, 122, 92, 0.52)';
        ctx2d.lineWidth = 4;
        for (let ring = 0; ring < 2; ring++) {
            const rad = w * (0.20 + ring * 0.16);
            ctx2d.beginPath();
            for (let i = 0; i <= 6; i++) {
                const a = (i / 6) * Math.PI * 2 + ring * 0.28;
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (i === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = 'rgba(255, 250, 240, 0.65)';
        ctx2d.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * h * 0.12);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(182, 152, 120, 0.24)';
        for (let k = 0; k < 28; k++) {
            const ang = (k * 2.39996) % (Math.PI * 2);
            const dist = w * (0.08 + ((k * 37) % 100) / 300);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 4 + (k % 5), 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.uyuni_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_salt_bedrock) matByName.mat_salt_bedrock.color.set(p.bedrock);
        if (matByName.mat_salt_substrata) matByName.mat_salt_substrata.color.set(p.subStrata);
        if (matByName.mat_salt_crust) matByName.mat_salt_crust.color.set(p.saltCrust);
        if (matByName.mat_salt_crust_alt) matByName.mat_salt_crust_alt.color.set(p.saltAlt);
        if (matByName.mat_salt_ridge) matByName.mat_salt_ridge.color.set(p.saltRidge);
        if (matByName.mat_salt_brine) matByName.mat_salt_brine.color.set(p.brine);
        if (matByName.mat_halite_crystal) matByName.mat_halite_crystal.color.set(p.crystal);
        if (matByName.mat_alkali_rock) matByName.mat_alkali_rock.color.set(p.rock);
        if (matByName.mat_survey_wood) matByName.mat_survey_wood.color.set(p.wood);
        if (matByName.mat_desert_scrub) matByName.mat_desert_scrub.color.set(p.scrub);
        if (matByName.mat_brine_glow) {
            matByName.mat_brine_glow.color.set(g);
            setDayEmissive(matByName.mat_brine_glow, g, 0.08);
            setNightEmissive(matByName.mat_brine_glow, g, 1.35);
        }
    });

    const makePolyPts = (sides, radius, wobbleAmt, rotOffset) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = rotOffset + (i / sides) * Math.PI * 2;
            const r = radius * (1 + (rand() - 0.5) * wobbleAmt);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const subStrataPts = makePolyPts(9, L.rSpread * 1.03, 0.14, 0.18);
    const subStrataGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(subStrataPts, L.subStrataH, 0.025 * S, {
        axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2
    }));
    const subStrata = markNamedPart(makeMesh('salt_flat_sub_strata', subStrataGeo, matSubStrata));
    subStrata.position.set(0, L.subStrataH * 0.5, 0);
    animGroup.add(subStrata);

    const bedrockPts = makePolyPts(9, L.rSpread * 0.96, 0.12, 0.24);
    const bedrockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bedrockPts, L.bedrockH, 0.032 * S, {
        axis: 'y', cornerRadius: 0.12 * S, bevelSegments: 2
    }));
    const bedrock = markNamedPart(makeMesh('salt_flat_bedrock', bedrockGeo, matBedrock));
    bedrock.position.set(0, L.subStrataH + L.bedrockH * 0.5 - 0.015 * S, 0);
    animGroup.add(bedrock);

    const plateBaseY = L.subStrataH + L.bedrockH - 0.025 * S;
    const centerPts = makePolyPts(6, L.rCenterPlate, 0.10, 0.22);
    const centerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(centerPts, L.plateH, 0.022 * S, {
        axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const centerPlate = markNamedPart(makeMesh('salt_plate_center', centerPlateGeo, matSaltCrust));
    centerPlate.position.set(-0.04 * S, plateBaseY + L.plateH * 0.5 + L.plateStep, -0.02 * S);
    centerPlate.rotation.set((rand() - 0.5) * 0.03, 0.08, (rand() - 0.5) * 0.03);
    animGroup.add(centerPlate);

    mountSurfaceDecal('salt_crust_cracks_decal', centerPlate, crustDecalMat, [L.rCenterPlate * 1.48, L.rCenterPlate * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const outerAngles = [0.22, 1.24, 2.28, 3.32, 4.38, 5.42];
    const plateCenters = [];
    for (let i = 0; i < outerAngles.length; i++) {
        const ang = outerAngles[i];
        const px = Math.cos(ang) * L.ringRadius;
        const pz = Math.sin(ang) * L.ringRadius;
        plateCenters.push([px, pz]);

        const isPoolPlate = i === 0;
        const pH = isPoolPlate ? L.plateH * 0.72 : L.plateH * (0.86 + (i % 3) * 0.08);
        const pRad = isPoolPlate ? L.rOuterPlate * 1.12 : L.rOuterPlate * (0.94 + (i % 2) * 0.10);
        const pPts = makePolyPts(6, pRad, 0.14, ang + 0.45);
        const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pPts, pH, 0.02 * S, {
            axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2
        }));
        const pMesh = makeMesh(`salt_plate_outer_${i + 1}`, pGeo, i % 2 === 0 ? matSaltAlt : matSaltCrust);
        pMesh.position.set(px, plateBaseY + pH * 0.5 + (i % 2 === 0 ? 0 : L.plateStep * 0.7), pz);
        pMesh.rotation.set((rand() - 0.5) * 0.045, ang * 0.25, (rand() - 0.5) * 0.045);
        animGroup.add(pMesh);
    }

    const ridgeBaseY = plateBaseY + L.plateH - 0.006 * S;
    for (let i = 0; i < 6; i++) {
        const a0 = (i / 6) * Math.PI * 2 + 0.18;
        const a1 = ((i + 1) / 6) * Math.PI * 2 + 0.18;
        const rIn = L.rCenterPlate * 0.96;
        const rOut = L.rSpread * 0.74;
        const midA = (a0 + a1) * 0.5;
        const pts = [
            [Math.cos(a0) * rIn, ridgeBaseY + 0.012 * S, Math.sin(a0) * rIn],
            [Math.cos(midA) * (rIn * 1.06), ridgeBaseY + 0.032 * S, Math.sin(midA) * (rIn * 1.06)],
            [Math.cos(a1) * rIn, ridgeBaseY + 0.014 * S, Math.sin(a1) * rIn]
        ];
        const ridgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [L.rRidge * 0.85, L.rRidge * 1.25, L.rRidge * 0.85], 10, 6, {
            profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
        }));
        animGroup.add(makeMesh(`salt_pressure_ridge_${i + 1}`, ridgeGeo, matSaltRidge));

        if (i % 2 === 0) {
            const spokePts = [
                [Math.cos(a0) * (rIn * 0.98), ridgeBaseY + 0.016 * S, Math.sin(a0) * (rIn * 0.98)],
                [Math.cos(a0 + 0.08) * ((rIn + rOut) * 0.5), ridgeBaseY + 0.028 * S, Math.sin(a0 + 0.08) * ((rIn + rOut) * 0.5)],
                [Math.cos(a0) * rOut, ridgeBaseY + 0.006 * S, Math.sin(a0) * rOut]
            ];
            const spokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(spokePts, [L.rRidge * 1.05, L.rRidge * 0.95, L.rRidge * 0.55], 8, 6, {
                profile: 'd_trim', aspect: 1.1, normalHint: [0, 1, 0]
            }));
            animGroup.add(makeMesh(`salt_seam_spoke_${i + 1}`, spokeGeo, matSaltRidge));
        }
    }

    const poolCenterX = plateCenters[0][0] * 0.92;
    const poolCenterZ = plateCenters[0][1] * 0.92;
    const poolPts = makePolyPts(7, L.rPool, 0.14, 0.35);
    const poolRimPts = makePolyPts(7, L.rPool * 1.22, 0.14, 0.35);
    const poolRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(poolRimPts, 0.048 * S, 0.014 * S, {
        axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2, holes: [poolPts]
    }));
    const poolRim = markNamedPart(makeMesh('brine_pool_rim', poolRimGeo, matSaltRidge));
    poolRim.position.set(poolCenterX, plateBaseY + L.plateH * 0.72 + 0.016 * S, poolCenterZ);
    animGroup.add(poolRim);

    const poolWaterGeo = makeBeveledExtrude(poolPts, 0.026 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 1
    });
    const poolWater = markNamedPart(makeMesh('brine_pool_surface', poolWaterGeo, matBrine, false));
    poolWater.position.set(poolCenterX, plateBaseY + L.plateH * 0.72 + 0.004 * S, poolCenterZ);
    animGroup.add(poolWater);

    const rockGroup = [];
    const mainRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: 0.24 * S },
        { op: 'add', pos: [-0.15 * S, 0.10 * S, 0.08 * S], r: 0.17 * S },
        { op: 'add', pos: [0.14 * S, 0.08 * S, -0.09 * S], r: 0.15 * S },
        { op: 'sub', pos: [0.06 * S, 0.24 * S, 0.14 * S], r: 0.10 * S }
    ], { resolution: 14, blend: 0.08 * S, noiseAmp: 0.025 * S, seed: 41 })));
    const mainRock = markNamedPart(makeMesh('alkali_outcrop_hero', mainRockGeo, matAlkaliRock));
    mainRock.position.set(L.rockBaseX, plateBaseY + 0.02 * S, L.rockBaseZ);
    mainRock.rotation.y = 0.55;
    animGroup.add(mainRock);
    rockGroup.push(mainRock);

    const sideRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.09 * S, 0], r: 0.16 * S },
        { op: 'add', pos: [0.10 * S, 0.06 * S, 0.05 * S], r: 0.11 * S },
        { op: 'sub', pos: [-0.05 * S, 0.16 * S, -0.06 * S], r: 0.07 * S }
    ], { resolution: 12, blend: 0.06 * S, noiseAmp: 0.02 * S, seed: 73 })));
    const sideRockA = makeMesh('alkali_outcrop_flank', sideRockGeo, matAlkaliRock);
    sideRockA.position.set(L.rockBaseX + 0.28 * S, plateBaseY + 0.015 * S, L.rockBaseZ - 0.12 * S);
    sideRockA.rotation.set(0.05, 1.4, -0.04);
    animGroup.add(sideRockA);
    rockGroup.push(sideRockA);

    const rearRock = makeMesh('alkali_outcrop_rear', sideRockGeo, matAlkaliRock);
    rearRock.position.set(L.rockBaseX - 0.18 * S, plateBaseY + 0.01 * S, L.rockBaseZ + 0.26 * S);
    rearRock.scale.set(0.82, 0.72, 0.88);
    rearRock.rotation.set(-0.04, 2.3, 0.06);
    animGroup.add(rearRock);
    rockGroup.push(rearRock);

    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.065 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 19
    })));
    for (const [ci, cx, cz, sc] of [
        [1, -L.rSpread * 0.42, L.rSpread * 0.36, 1.0],
        [2, -L.rSpread * 0.28, L.rSpread * 0.52, 0.78],
        [3, L.rSpread * 0.12, -L.rSpread * 0.54, 0.92],
        [4, L.rSpread * 0.46, -L.rSpread * 0.22, 0.84]
    ]) {
        const chunk = makeMesh(`salt_chunk_${ci}`, chunkGeo, ci % 2 === 0 ? matSaltRidge : matAlkaliRock);
        chunk.position.set(cx, plateBaseY + L.plateH * 0.78, cz);
        chunk.scale.set(sc, sc * 0.85, sc);
        chunk.rotation.set((rand() - 0.5) * 0.22, ci * 1.1, (rand() - 0.5) * 0.22);
        animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const makeCrystalSpire = (rBase, height) => {
        const hexPts = [];
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            hexPts.push([Math.cos(a) * rBase, Math.sin(a) * rBase]);
        }
        const geo = makeBeveledExtrude(hexPts, height, rBase * 0.26, { axis: 'y', bevelSegments: 1 });
        return bakeConvexEdgeHighlight(makeFaceted(geo));
    };

    if (L.hasCrystalClusters) {
        const crystalDefs = [
            { name: 'halite_spire_hero', x: poolCenterX - L.rPool * 0.95, z: poolCenterZ - L.rPool * 0.52, r: 0.058 * S, h: 0.34 * S, rx: -0.14, rz: 0.22, ry: 0.3 },
            { name: 'halite_spire_2', x: poolCenterX - L.rPool * 1.12, z: poolCenterZ - L.rPool * 0.32, r: 0.044 * S, h: 0.22 * S, rx: -0.22, rz: 0.34, ry: 1.1 },
            { name: 'halite_spire_3', x: poolCenterX - L.rPool * 0.76, z: poolCenterZ - L.rPool * 0.74, r: 0.040 * S, h: 0.20 * S, rx: 0.16, rz: 0.18, ry: 2.0 },
            { name: 'halite_spire_4', x: poolCenterX + L.rPool * 0.88, z: poolCenterZ - L.rPool * 0.62, r: 0.050 * S, h: 0.26 * S, rx: -0.18, rz: -0.24, ry: 0.8 },
            { name: 'halite_spire_5', x: poolCenterX + L.rPool * 1.04, z: poolCenterZ - L.rPool * 0.44, r: 0.036 * S, h: 0.17 * S, rx: -0.28, rz: -0.32, ry: 1.9 },
            { name: 'halite_spire_6', x: L.rockBaseX + 0.16 * S, z: L.rockBaseZ + 0.22 * S, r: 0.052 * S, h: 0.29 * S, rx: 0.18, rz: -0.16, ry: 0.5 },
            { name: 'halite_spire_7', x: L.rockBaseX + 0.26 * S, z: L.rockBaseZ + 0.14 * S, r: 0.038 * S, h: 0.19 * S, rx: 0.26, rz: -0.28, ry: 2.5 }
        ];
        for (const c of crystalDefs) {
            const cGeo = makeCrystalSpire(c.r, c.h);
            const cMesh = makeMesh(c.name, cGeo, matCrystal);
            cMesh.position.set(c.x, plateBaseY + L.plateH * 0.72 + c.h * 0.36, c.z);
            cMesh.rotation.set(c.rx, c.ry, c.rz);
            animGroup.add(cMesh);
        }
        markNamedPart(animGroup.getObjectByName('halite_spire_hero'));

        const veinGeo = makeCrystalSpire(0.026 * S, 0.11 * S);
        for (const [vi, vx, vz] of [
            [1, poolCenterX - L.rPool * 0.92, poolCenterZ - L.rPool * 0.48],
            [2, poolCenterX + L.rPool * 0.84, poolCenterZ - L.rPool * 0.56],
            [3, L.rockBaseX + 0.18 * S, L.rockBaseZ + 0.18 * S]
        ]) {
            const vMesh = makeMesh(`mineral_glow_core_${vi}`, veinGeo, matGlow, false);
            vMesh.position.set(vx, plateBaseY + L.plateH * 0.84, vz);
            vMesh.rotation.set(0.14, vi * 1.3, -0.12);
            animGroup.add(vMesh);
        }
        veinGeo.dispose();
    }

    if (L.hasSurveyMarker) {
        const stakeBaseY = plateBaseY + L.plateH * 0.45;
        const stakePost = markNamedPart(makeMesh('desert_survey_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.stakeH, 0.085 * S, 0.016 * S, 2, 2.5, 0.86)), matWood));
        stakePost.position.set(L.stakeX, stakeBaseY + L.stakeH * 0.5 - 0.04 * S, L.stakeZ);
        stakePost.rotation.set(0.06, -0.35, -0.09);
        animGroup.add(stakePost);

        const collarGeo = makeRoundedBox(0.105 * S, 0.045 * S, 0.105 * S, 0.012 * S, 2, 2.5);
        for (const [bi, frac] of [[1, 0.28], [2, 0.76]]) {
            const band = makeMesh(`survey_iron_band_${bi}`, collarGeo, matIron);
            band.position.set(L.stakeX - 0.085 * S * frac, stakeBaseY + L.stakeH * frac, L.stakeZ + 0.055 * S * frac);
            band.rotation.set(0.06, -0.35, -0.09);
            animGroup.add(band);
        }
        collarGeo.dispose();

        const armY = stakeBaseY + L.stakeH * 0.78;
        const armTopX = L.stakeX - 0.065 * S;
        const armTopZ = L.stakeZ + 0.045 * S;
        makeStrutBetween('survey_cross_arm', [armTopX, armY, armTopZ], [armTopX - 0.24 * S, armY + 0.02 * S, armTopZ + 0.10 * S], 0.024 * S, matWood, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('survey_brace_pin', [armTopX, armY - 0.12 * S, armTopZ], [armTopX - 0.13 * S, armY + 0.01 * S, armTopZ + 0.05 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const capMesh = makeMesh('survey_brass_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.05 * S, 0.11 * S, 0.014 * S, 2, 2.4)), matBrass);
        capMesh.position.set(L.stakeX - 0.078 * S, stakeBaseY + L.stakeH - 0.02 * S, L.stakeZ + 0.052 * S);
        capMesh.rotation.set(0.06, -0.35, -0.09);
        animGroup.add(capMesh);

        const beaconX = armTopX - 0.21 * S;
        const beaconZ = armTopZ + 0.088 * S;
        makeStrutBetween('survey_beacon_hook', [beaconX, armY + 0.01 * S, beaconZ], [beaconX, armY - 0.06 * S, beaconZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const beaconHousing = makeMesh('survey_beacon_housing', makeRoundedBox(0.08 * S, 0.11 * S, 0.08 * S, 0.016 * S, 2, 2.4), matBrass);
        beaconHousing.position.set(beaconX, armY - 0.105 * S, beaconZ);
        animGroup.add(beaconHousing);

        const beaconCore = makeMesh('survey_beacon_core', makeRoundedBox(0.056 * S, 0.065 * S, 0.092 * S, 0.010 * S, 1, 2.5), matGlow, false);
        beaconCore.position.set(beaconX, armY - 0.105 * S, beaconZ);
        animGroup.add(beaconCore);
    }

    const scrubGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.2, seed: 88 });
    for (const [si, sx, sz] of [
        [1, L.rockBaseX - 0.24 * S, L.rockBaseZ - 0.16 * S],
        [2, L.stakeX - 0.18 * S, L.stakeZ + 0.12 * S]
    ]) {
        const scrub = makeMesh(`desert_scrub_tuft_${si}`, scrubGeo, matScrub);
        scrub.position.set(sx, plateBaseY + L.plateH * 0.78, sz);
        scrub.rotation.y = si * 1.4;
        animGroup.add(scrub);
    }
    scrubGeo.dispose();

    addSocket('tile_center', animGroup, [-0.04 * S, L.centerTopY, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.subStrataH + L.bedrockH, L.rSpread * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([subStrata, bedrock, centerPlate], { name: 'col_salt_flat_ground', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rockGroup, { name: 'col_alkali_outcrop', type: 'box', parentNode: animGroup, layer: 'terrain' });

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