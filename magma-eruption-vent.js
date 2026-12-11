// Asset: magma_eruption_vent | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted basalt caldera cone with molten magma pool, asymmetric lava spillway, obsidian spires, and MASK-cutout eruption plume.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'magma_eruption_vent',
    name: 'Magma Eruption Vent',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volcanic_hazard', 'night_glow', 'vfx_emitter', 'equippable_sockets'],
    sceneTags: ['volcanic', 'magma', 'lava', 'vent', 'eruption', 'basalt', 'obsidian', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'sulfur_caldera', 'azure_abyssal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ventHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        eruptionPlume: { type: 'boolean', group: 'structure', default: true },
        obsidianSpireCount: { type: 'integer', group: 'structure', default: 5, min: 2, max: 8, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Active Magma Vent',
            values: { colorway: 'obsidian_magma', accentColor: '', ventHeight: 1.55, eruptionPlume: true, obsidianSpireCount: 5, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Low Vent',
            values: { colorway: 'obsidian_magma', accentColor: '', ventHeight: 1.15, eruptionPlume: false, obsidianSpireCount: 2, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Caldera Cone',
            values: { colorway: 'sulfur_caldera', accentColor: '', ventHeight: 2.05, eruptionPlume: true, obsidianSpireCount: 8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Abyssal Night Eruption',
            values: { colorway: 'azure_abyssal', accentColor: '#00E5FF', ventHeight: 1.70, eruptionPlume: true, obsidianSpireCount: 6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crystal Crag Mound',
            values: { colorway: 'sulfur_caldera', accentColor: '#FF9E2C', ventHeight: 1.40, eruptionPlume: false, obsidianSpireCount: 7, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['obsidian_lava_bridge', 'volcanic_basalt_arch', 'magma_crystal_cluster', 'cinder_forge_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeErodedVortexGeo, makeShockwaveRingGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'sulfur_caldera', 'azure_abyssal'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ventHeight = clamp(options.ventHeight, 1.15, 2.05, 1.55);
    const eruptionPlume = options.eruptionPlume !== undefined ? Boolean(options.eruptionPlume) : true;
    const obsidianSpireCount = clampInt(options.obsidianSpireCount, 2, 8, 5);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ventHeight, eruptionPlume, obsidianSpireCount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#3A3E48', crust: '#545A68', obsidian: '#1D212B', sulfur: '#C99B38',
            magma: '#FF6B1A', glow: '#FF7B1C',
            ramp: ['#FFF7C2', '#FFB833', '#FF4D00', '#6E0C0C']
        },
        sulfur_caldera: {
            basalt: '#46433D', crust: '#686254', obsidian: '#252320', sulfur: '#DEC044',
            magma: '#FF8A1F', glow: '#FF9E2C',
            ramp: ['#FFFBE0', '#FFD24D', '#FF6A00', '#6B1C08']
        },
        azure_abyssal: {
            basalt: '#2C3445', crust: '#414E66', obsidian: '#172033', sulfur: '#4AA8B8',
            magma: '#00D4FF', glow: '#00E5FF',
            ramp: ['#E8FFFF', '#72F4FF', '#0099FF', '#12246B']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        crustH: 0.14 * S,
        rPlinth: 1.72 * S,
        rCrust: 1.46 * S,
        rConeBase: 1.14 * S,
        rCrater: 0.48 * S,
        coneH: ventHeight * S,
        coneBaseY: 0.22 * S,
        coneTopY: (0.22 + ventHeight) * S,
        craterFloorY: (0.22 + ventHeight - 0.34) * S,
        magmaPoolY: (0.22 + ventHeight - 0.14) * S,
        plumeH: (0.95 + ventHeight * 0.28) * S,
        rFumarole: 0.32 * S,
        fumaroleH: (0.62 + ventHeight * 0.18) * S,
        eruptionPlume,
        obsidianSpireCount
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_vent_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04, weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_vent_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.68,
        clearcoat: 0.55, clearcoatRoughness: 0.12, aoMode: 'cool', aoBottom: 0.70, aoTop: 1.06
    });
    const matSulfur = makeMat('mat_vent_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.72, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
    });
    const matIron = makeMat('mat_vent_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });

    const magmaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', steps: 5, seed: 41, colorRamp: pal.ramp
    });
    const matMagma = makeMat('mat_vent_magma', 'emissive_core', {
        color: glowHex, map: magmaTex, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { scrollUV: [0, -0.35], pulseHz: 1.1, pulseAmpRange: [0.82, 1.28] });

    const plumeTex = makeVfxFlipbookTexture('stylized_flame', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, seed: 73, colorRamp: pal.ramp
    });
    const matPlume = makeMat('mat_vent_plume', 'emissive_core', {
        color: '#FFFFFF', map: plumeTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.26, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matPlume, { flipbookGrid: [4, 4], flipbookFps: 16, pulseHz: 1.8, pulseAmpRange: [0.85, 1.35] });

    const runeDecalMat = makeCanvasDecal('mat_vent_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#242832';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.19);
        ctx2d.lineTo(w * 0.74, h * 0.66);
        ctx2d.lineTo(w * 0.26, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#242832';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.34);
        ctx2d.lineTo(w * 0.61, h * 0.57);
        ctx2d.lineTo(w * 0.39, h * 0.57);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF5D6';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VENT', w * 0.5, h * 0.77, w * 0.52);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_vent_obsidian) matByName.mat_vent_obsidian.color.set(p.obsidian);
        if (matByName.mat_vent_sulfur) matByName.mat_vent_sulfur.color.set(p.sulfur);
        if (matByName.mat_vent_magma) {
            matByName.mat_vent_magma.color.set(g);
            setDayEmissive(matByName.mat_vent_magma, g, 0.45);
            setNightEmissive(matByName.mat_vent_magma, g, 1.55);
        }
        if (matByName.mat_vent_plume) {
            setDayEmissive(matByName.mat_vent_plume, g, 0.65);
            setNightEmissive(matByName.mat_vent_plume, g, 1.65);
        }
        if (matByName.mat_vent_rune_decal) {
            setDayEmissive(matByName.mat_vent_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_vent_rune_decal, g, 1.15);
        }
    });

    // Primary Massing: Stepped Basalt Plinth & Sculpted Caldera Cone
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.95, L.plinthH * 0.82],
        [L.rPlinth * 0.89, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(12, 8), [1.04, 1.0, 0.97])));
    const plinthBase = markNamedPart(makeMesh('vent_plinth_base', plinthGeo, matBasalt));
    animGroup.add(plinthBase);

    const crustGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rCrust, L.plinthH - 0.02 * S],
        [L.rCrust * 0.96, L.plinthH + L.crustH * 0.72],
        [L.rCrust * 0.88, L.plinthH + L.crustH],
        [0, L.plinthH + L.crustH]
    ], lodSeg(11, 8), [0.98, 1.0, 1.04])));
    const plinthCrust = markNamedPart(makeMesh('vent_plinth_crust', crustGeo, matCrust));
    animGroup.add(plinthCrust);

    const coneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.coneBaseY],
        [L.rConeBase, L.coneBaseY],
        [L.rConeBase * 0.90, L.coneBaseY + L.coneH * 0.28],
        [L.rConeBase * 0.73, L.coneBaseY + L.coneH * 0.62],
        [L.rCrater * 1.24, L.coneTopY - 0.12 * S],
        [L.rCrater * 1.10, L.coneTopY],
        [L.rCrater * 0.88, L.coneTopY - 0.04 * S],
        [L.rCrater * 0.72, L.craterFloorY],
        [0, L.craterFloorY]
    ], lodSeg(14, 10), [1.03, 1.0, 0.98])));
    const coneMesh = markNamedPart(makeMesh('vent_cone_body', coneGeo, matBasalt));
    animGroup.add(coneMesh);

    // Sculpted Organic Crater Rim Collar (Porous Implicit Blob)
    const rimPrimitives = [];
    const rimLobes = 6;
    for (let i = 0; i < rimLobes; i++) {
        const ang = (i / rimLobes) * Math.PI * 2 + 0.18;
        const rRing = L.rCrater * 1.06;
        const lobeH = (0.14 + (i % 2 === 0 ? 0.08 : -0.02)) * S;
        rimPrimitives.push({
            op: 'add',
            a: [Math.cos(ang) * rRing, -0.05 * S, Math.sin(ang) * rRing],
            b: [Math.cos(ang + 0.12) * (rRing * 0.94), lobeH, Math.sin(ang + 0.12) * (rRing * 0.94)],
            r: 0.21 * S
        });
    }
    rimPrimitives.push({ op: 'sub', pos: [0, 0.08 * S, 0], r: L.rCrater * 0.84 });
    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob(rimPrimitives, {
        resolution: 20, blend: 0.12 * S, noiseAmp: 0.025 * S, noiseFreq: 4.2, seed: 19
    })));
    const craterCollar = markNamedPart(makeMesh('vent_crater_collar', collarGeo, matCrust));
    craterCollar.position.set(0, L.coneTopY - 0.04 * S, 0);
    animGroup.add(craterCollar);

    // Molten Magma Pool & Simmering Blisters
    const poolGeo = makeLatheProfile([
        [0, L.craterFloorY - 0.02 * S],
        [L.rCrater * 0.96, L.craterFloorY - 0.02 * S],
        [L.rCrater * 0.94, L.magmaPoolY - 0.03 * S],
        [L.rCrater * 0.62, L.magmaPoolY + 0.02 * S],
        [0, L.magmaPoolY + 0.05 * S]
    ], lodSeg(14, 10));
    const magmaPool = markNamedPart(makeMesh('vent_magma_pool', poolGeo, matMagma, false));
    animGroup.add(magmaPool);

    const blisterGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 12 });
    for (const [bi, bx, bz, bs] of [
        [1, 0.14 * S, 0.10 * S, 1.0],
        [2, -0.16 * S, -0.06 * S, 0.85],
        [3, 0.02 * S, -0.17 * S, 0.72]
    ]) {
        const blister = makeMesh(`vent_magma_blister_${bi}`, blisterGeo, matMagma, false);
        blister.position.set(bx, L.magmaPoolY + 0.01 * S, bz);
        blister.scale.setScalar(bs);
        animGroup.add(blister);
    }
    blisterGeo.dispose();

    // Hero Asymmetry #1: Front-Right Molten Lava Overflow Channel & Levees
    const spillPts = [
        [-0.14 * S, L.magmaPoolY + 0.01 * S, 0.28 * S],
        [-0.24 * S, L.coneTopY - 0.04 * S, L.rCrater * 1.08],
        [-0.38 * S, L.coneBaseY + L.coneH * 0.56, L.rConeBase * 0.68],
        [-0.50 * S, L.coneBaseY + L.coneH * 0.22, L.rConeBase * 0.92],
        [-0.56 * S, L.plinthH + L.crustH - 0.01 * S, L.rCrust * 0.82]
    ];
    const spillGeo = makeTaperedTube(spillPts, [0.10 * S, 0.12 * S, 0.15 * S, 0.18 * S, 0.20 * S], lodSeg(18, 10), 8, {
        profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.55
    });
    const lavaSpillway = markNamedPart(makeMesh('vent_lava_spillway', spillGeo, matMagma, false));
    animGroup.add(lavaSpillway);

    const puddleGeo = makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.08, seed: 55 });
    const lavaPuddle = markNamedPart(makeMesh('vent_lava_puddle', puddleGeo, matMagma, false));
    lavaPuddle.position.set(-0.56 * S, L.plinthH + L.crustH - 0.01 * S, L.rCrust * 0.80);
    animGroup.add(lavaPuddle);

    for (const [li, offsetX, offsetZ] of [['l', 0.15 * S, 0.04 * S], ['r', -0.15 * S, -0.04 * S]]) {
        const leveePts = spillPts.slice(1).map(([px, py, pz]) => [px + offsetX, py - 0.02 * S, pz + offsetZ]);
        const leveeGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(leveePts, [0.06 * S, 0.08 * S, 0.09 * S, 0.07 * S], 10, 6)));
        animGroup.add(makeMesh(`vent_levee_${li}`, leveeGeo, matCrust));
    }

    // Hero Asymmetry #2: Back-Left Parasitic Fumarole Chimney (Polishes back_34 & top_down)
    const fumX = 0.72 * S;
    const fumZ = -0.62 * S;
    const fumBaseY = L.plinthH + L.crustH - 0.06 * S;
    const fumGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rFumarole * 1.15, 0],
        [L.rFumarole * 0.88, L.fumaroleH * 0.52],
        [L.rFumarole * 0.64, L.fumaroleH],
        [L.rFumarole * 0.44, L.fumaroleH - 0.03 * S],
        [L.rFumarole * 0.36, L.fumaroleH - 0.18 * S],
        [0, L.fumaroleH - 0.18 * S]
    ], lodSeg(10, 8))));
    const sideFumarole = markNamedPart(makeMesh('vent_side_fumarole', fumGeo, matBasalt));
    sideFumarole.position.set(fumX, fumBaseY, fumZ);
    sideFumarole.rotation.set(-0.12, 0.35, -0.14);
    animGroup.add(sideFumarole);

    const fumThroatGeo = makeSmoothBlob(L.rFumarole * 0.42, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 31 });
    const fumThroat = makeMesh('vent_fumarole_throat', fumThroatGeo, matMagma, false);
    fumThroat.position.set(fumX + 0.08 * S, fumBaseY + L.fumaroleH - 0.10 * S, fumZ - 0.06 * S);
    animGroup.add(fumThroat);

    // Glowing Radial Magma Fissure Veins on Cone Flanks
    const fissureAngles = [0.65, -1.35, 2.55];
    for (let fi = 0; fi < fissureAngles.length; fi++) {
        const ang = fissureAngles[fi];
        const cA = Math.cos(ang), sA = Math.sin(ang);
        const fPts = [
            [cA * L.rCrater * 1.04, L.coneTopY - 0.18 * S, sA * L.rCrater * 1.04],
            [cA * L.rConeBase * 0.72, L.coneBaseY + L.coneH * 0.58, sA * L.rConeBase * 0.72],
            [cA * L.rConeBase * 0.90, L.coneBaseY + L.coneH * 0.24, sA * L.rConeBase * 0.90],
            [cA * L.rConeBase * 1.02, L.plinthH + L.crustH + 0.01 * S, sA * L.rConeBase * 1.02]
        ];
        const fGeo = makeTaperedTube(fPts, [0.025 * S, 0.048 * S, 0.042 * S, 0.018 * S], 10, 6);
        animGroup.add(makeMesh(`vent_fissure_vein_${fi + 1}`, fGeo, matMagma, false));
    }

    // Grounded Basalt Crag Boulders (Clamped Strictly Inside Plinth Radius)
    const boulderSpecs = [
        { ang: 0.35, dist: 0.74, r: 0.26 * S, sx: 1.25, sy: 0.76, sz: 1.05 },
        { ang: -0.95, dist: 0.70, r: 0.24 * S, sx: 1.15, sy: 0.85, sz: 1.20 },
        { ang: 1.95, dist: 0.72, r: 0.28 * S, sx: 1.30, sy: 0.78, sz: 0.95 },
        { ang: -2.45, dist: 0.71, r: 0.25 * S, sx: 1.10, sy: 0.88, sz: 1.15 }
    ];
    for (let bi = 0; bi < boulderSpecs.length; bi++) {
        const b = boulderSpecs[bi];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 80 + bi * 13
        })));
        const bMesh = makeMesh(`vent_basalt_boulder_${bi + 1}`, bGeo, bi % 2 === 0 ? matBasalt : matCrust);
        const rad = Math.min(L.rPlinth * b.dist, L.rPlinth * 0.84 - b.r);
        bMesh.position.set(Math.cos(b.ang) * rad, L.plinthH + b.r * b.sy * 0.48, Math.sin(b.ang) * rad);
        bMesh.rotation.set((rand() - 0.5) * 0.14, b.ang, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }

    // Sulfur Mineral Crust Deposits
    const sulfurPts = [
        [0.42 * S, L.coneTopY - 0.08 * S, 0.24 * S, 0.14 * S],
        [fumX - 0.12 * S, fumBaseY + L.fumaroleH - 0.06 * S, fumZ + 0.16 * S, 0.13 * S],
        [-0.36 * S, L.coneBaseY + L.coneH * 0.42, -0.58 * S, 0.16 * S]
    ];
    for (let si = 0; si < sulfurPts.length; si++) {
        const [sx, sy, sz, rSulf] = sulfurPts[si];
        const sGeo = makeSmoothBlob(rSulf, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.15, seed: 200 + si * 7 });
        const sMesh = makeMesh(`vent_sulfur_deposit_${si + 1}`, sGeo, matSulfur);
        sMesh.position.set(sx, sy, sz);
        animGroup.add(sMesh);
    }

    // Asymmetric Faceted Obsidian Crystal Spires (Structure Knob: obsidianSpireCount)
    const spireAngles = [0.82, 1.52, -0.42, -1.62, 2.38, -2.75, 0.10, -2.05];
    for (let ci = 0; ci < obsidianSpireCount; ci++) {
        const ang = spireAngles[ci % spireAngles.length];
        const spireH = (0.48 + (ci % 3) * 0.16) * S;
        const rSpire = (0.095 + (ci % 2) * 0.03) * S;
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rSpire * 1.12, 0],
            [rSpire, spireH * 0.32],
            [rSpire * 0.72, spireH * 0.76],
            [0, spireH]
        ], 6)));
        const spireMesh = makeMesh(`vent_obsidian_spire_${ci + 1}`, spireGeo, matObsidian);
        const dist = Math.min(L.rCrust * (0.78 + (ci % 2) * 0.08), L.rPlinth * 0.76);
        const cx = Math.cos(ang) * dist;
        const cz = Math.sin(ang) * dist;
        spireMesh.position.set(cx, L.plinthH + L.crustH - 0.06 * S, cz);
        spireMesh.rotation.set(Math.sin(ang) * 0.24, ang, -Math.cos(ang) * 0.24);
        animGroup.add(spireMesh);
        if (ci === 0) markNamedPart(spireMesh);

        const shardH = spireH * 0.52;
        const rShard = rSpire * 0.62;
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rShard, 0],
            [rShard * 0.74, shardH * 0.72],
            [0, shardH]
        ], 6)));
        const shardMesh = makeMesh(`vent_obsidian_shard_${ci + 1}`, shardGeo, matObsidian);
        shardMesh.position.set(cx + Math.cos(ang + 0.5) * 0.11 * S, L.plinthH + L.crustH - 0.05 * S, cz + Math.sin(ang + 0.5) * 0.11 * S);
        shardMesh.rotation.set(Math.sin(ang + 0.5) * 0.34, ang + 0.6, -Math.cos(ang + 0.5) * 0.34);
        animGroup.add(shardMesh);
    }

    // Front-Left Geothermal Basalt Marker Slab + 512px Volcanic Emblem Decal
    const markerSlab = markNamedPart(makeMesh('vent_marker_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.16 * S, 0.03 * S, 2, 2.5, 0.90)), matCrust));
    markerSlab.position.set(0.68 * S, L.plinthH + L.crustH + 0.20 * S, 0.88 * S);
    markerSlab.rotation.set(-0.14, 0.38, 0.04);
    animGroup.add(markerSlab);

    const markerClamp = makeMesh('vent_marker_clamp', makeRoundedBox(0.50 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.6), matIron);
    markerClamp.position.set(0.68 * S, L.plinthH + L.crustH + 0.01 * S, 0.88 * S);
    markerClamp.rotation.y = 0.38;
    animGroup.add(markerClamp);

    mountSurfaceDecal('vent_marker_emblem', markerSlab, runeDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Structure Knob: Erupting Magma Plume, Splash Crown, Lava Jets & Airborne Ember Bombs
    if (eruptionPlume) {
        const vortexGeo = makeErodedVortexGeo(L.rCrater * 0.38, L.rCrater * 0.84, L.plumeH, {
            radialSeg: lodSeg(14, 10), heightSeg: 10, twistTurns: 0.85, waistPinch: 0.22
        });
        const plumeCore = markNamedPart(makeMesh('vent_eruption_plume', vortexGeo, matPlume, false));
        plumeCore.position.set(0, L.magmaPoolY - 0.02 * S, 0);
        animGroup.add(plumeCore);

        const crownGeo = makeShockwaveRingGeo(L.rCrater * 0.46, L.rCrater * 1.02, 0.34 * S, {
            radialSeg: lodSeg(16, 10), ringSeg: 4, waveCount: 5, waveAmp: 0.12 * S
        });
        const plumeCrown = markNamedPart(makeMesh('vent_eruption_crown', crownGeo, matPlume, false));
        plumeCrown.position.set(0, L.magmaPoolY + 0.02 * S, 0);
        animGroup.add(plumeCrown);

        for (const [ai, ang, reach, peakH] of [
            [1, 0.55, 0.64 * S, L.plumeH * 0.72],
            [2, -2.15, 0.58 * S, L.plumeH * 0.62]
        ]) {
            const cA = Math.cos(ang), sA = Math.sin(ang);
            const arcPts = [
                [cA * 0.12 * S, L.magmaPoolY, sA * 0.12 * S],
                [cA * reach * 0.45, L.magmaPoolY + peakH * 0.85, sA * reach * 0.45],
                [cA * reach * 0.82, L.magmaPoolY + peakH, sA * reach * 0.82],
                [cA * reach, L.magmaPoolY + peakH * 0.42, sA * reach]
            ];
            const arcGeo = makeTaperedTube(arcPts, [0.07 * S, 0.06 * S, 0.045 * S, 0.018 * S], 12, 7);
            animGroup.add(makeMesh(`vent_lava_jet_${ai}`, arcGeo, matMagma, false));
        }

        const bombGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 7, hSeg: 5, amp: 0.20, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, seed: 91 }));
        for (const [ei, ex, ey, ez, es] of [
            [1, 0.34 * S, L.magmaPoolY + L.plumeH * 0.86, 0.26 * S, 1.0],
            [2, -0.42 * S, L.magmaPoolY + L.plumeH * 0.74, 0.18 * S, 0.85],
            [3, 0.18 * S, L.magmaPoolY + L.plumeH * 1.02, -0.32 * S, 0.75],
            [4, -0.22 * S, L.magmaPoolY + L.plumeH * 0.92, -0.28 * S, 0.90]
        ]) {
            const bomb = makeMesh(`vent_ember_bomb_${ei}`, bombGeo, matMagma, false);
            bomb.position.set(ex, ey, ez);
            bomb.scale.setScalar(es);
            bomb.userData.allowFloat = true;
            animGroup.add(bomb);
        }
        bombGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.coneTopY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_thruster', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.coneTopY + (eruptionPlume ? L.plumeH : 0.14 * S), 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthCrust], { name: 'col_vent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([coneMesh, craterCollar], { name: 'col_vent_cone', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}