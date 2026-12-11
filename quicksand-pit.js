// Asset: quicksand_pit | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi desert quicksand vortex diorama with swirling wet silt, warning sign & sunken debris.
// Supports 3 desert colorways, dynamic pit radius, modular debris/rocks, and localized night lantern glow.

export const meta = {
    id: 'quicksand_pit',
    name: 'Desert Quicksand Pit',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'night_glow', 'equippable_sockets'],
    sceneTags: ['desert', 'quicksand', 'pit', 'hazard', 'trap', 'arid', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_canyon', 'oasis_silt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.25 },
        hasWarningSignAndDebris: { type: 'boolean', group: 'structure', default: true },
        hasRimRocksAndCacti: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sahara Hazard Pit',
            values: { colorway: 'sahara_gold', accentColor: '', pitRadius: 2.1, hasWarningSignAndDebris: true, hasRimRocksAndCacti: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dune Sinkhole',
            values: { colorway: 'sahara_gold', accentColor: '', pitRadius: 1.6, hasWarningSignAndDebris: false, hasRimRocksAndCacti: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Vortex',
            values: { colorway: 'red_canyon', accentColor: '', pitRadius: 2.6, hasWarningSignAndDebris: true, hasRimRocksAndCacti: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Oasis Silt',
            values: { colorway: 'oasis_silt', accentColor: '#00E5FF', pitRadius: 2.1, hasWarningSignAndDebris: true, hasRimRocksAndCacti: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Red Sand Basin',
            values: { colorway: 'red_canyon', accentColor: '#FF9E2C', pitRadius: 2.35, hasWarningSignAndDebris: false, hasRimRocksAndCacti: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_oasis_palms', 'sandstone_obelisk_ruin', 'cactus_rock_cluster', 'caravan_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_canyon', 'oasis_silt'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitRadius = clamp(options.pitRadius, 1.6, 2.6, 2.1);
    const hasWarningSignAndDebris = options.hasWarningSignAndDebris !== undefined ? Boolean(options.hasWarningSignAndDebris) : true;
    const hasRimRocksAndCacti = options.hasRimRocksAndCacti !== undefined ? Boolean(options.hasRimRocksAndCacti) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, pitRadius,
        hasWarningSignAndDebris, hasRimRocksAndCacti, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            sandDry: '#E4C488', sandWet: '#A97843', bedrock: '#B57B4C',
            cactus: '#3F8E4C', bubble: '#BE8D54', glow: '#FF9E2C', flower: '#FF5A5F'
        },
        red_canyon: {
            sandDry: '#D98B62', sandWet: '#8C4B32', bedrock: '#9B543B',
            cactus: '#4B8245', bubble: '#A85F42', glow: '#FF9E2C', flower: '#FFD166'
        },
        oasis_silt: {
            sandDry: '#D8C79A', sandWet: '#6D7A63', bedrock: '#7F7868',
            cactus: '#2F8A61', bubble: '#839177', glow: '#00E5FF', flower: '#FF7B9C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPit = pitRadius * S;
    const L = strictLayout({
        S,
        rPit,
        rOuter: rPit * 1.24,
        rPlinth: rPit * 1.28,
        rVortex: rPit * 0.84,
        plinthH: 0.14 * S,
        rimH: 0.44 * S,
        basinFloorY: 0.12 * S,
        vortexY: 0.16 * S,
        vortexDepth: 0.18 * S,
        hasWarningSignAndDebris,
        hasRimRocksAndCacti
    });

    const matSandDry = makeMat('mat_pit_sand_dry', 'primary_surface', {
        color: pal.sandDry, roughness: 0.90, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matSandWet = makeMat('mat_pit_sand_wet', 'primary_surface', {
        color: pal.sandWet, roughness: 0.34, metalness: 0.04, microKind: 'stone', aoMode: 'warm'
    });
    const matBedrock = makeMat('mat_pit_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_pit_timber', 'wood_natural', {
        color: '#8C5B34', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matTimberDark = makeMat('mat_pit_timber_dark', 'wood_natural', {
        color: '#5F3B20', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matRope = makeMat('mat_pit_rope', 'cloth_accent', {
        color: '#D8C39A', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBone = makeMat('mat_pit_bone', 'secondary_trim', {
        color: '#EDE4D3', roughness: 0.68, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCactus = makeMat('mat_pit_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFlower = makeMat('mat_pit_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.36, metalness: 0.02
    });
    const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBubble = makeMat('mat_pit_bubble', 'secondary_trim', {
        color: pal.bubble, roughness: 0.18, metalness: 0.04
    });
    const matGlow = makeMat('mat_pit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matSandWet, { scrollUV: [0.05, -0.04], pulseHz: 0.4, pulseAmpRange: [0.94, 1.06] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pit_sand_dry) matByName.mat_pit_sand_dry.color.set(p.sandDry);
        if (matByName.mat_pit_sand_wet) matByName.mat_pit_sand_wet.color.set(p.sandWet);
        if (matByName.mat_pit_bedrock) matByName.mat_pit_bedrock.color.set(p.bedrock);
        if (matByName.mat_pit_cactus) matByName.mat_pit_cactus.color.set(p.cactus);
        if (matByName.mat_pit_bubble) matByName.mat_pit_bubble.color.set(p.bubble);
        if (matByName.mat_pit_flower) matByName.mat_pit_flower.color.set(p.flower);
        if (matByName.mat_pit_glow) {
            matByName.mat_pit_glow.color.set(g);
            setDayEmissive(matByName.mat_pit_glow, g, 0.18);
            setNightEmissive(matByName.mat_pit_glow, g, 1.45);
        }
    });

    const evalFunnelY = (r) => {
        const t = Math.min(1, Math.max(0, r / L.rVortex));
        return L.vortexDepth * (t * t * 0.72 + t * 0.28);
    };

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.97, L.plinthH * 0.85],
        [L.rOuter * 0.94, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('pit_bedrock_plinth', makeLatheProfile(plinthProfile, 28), matBedrock));
    animGroup.add(plinthMesh);

    const bermProfile = [
        [0, L.plinthH * 0.6],
        [L.rOuter, L.plinthH * 0.75],
        [L.rOuter * 0.98, L.rimH * 0.56],
        [L.rPit * 1.07, L.rimH * 0.94],
        [L.rPit * 0.96, L.rimH],
        [L.rPit * 0.84, L.rimH * 0.82],
        [L.rPit * 0.62, L.vortexY + 0.12 * S],
        [L.rPit * 0.30, L.basinFloorY + 0.04 * S],
        [0, L.basinFloorY]
    ];
    const bermMesh = markNamedPart(makeMesh('pit_dune_berm', makeLatheProfile(bermProfile, 30), matSandDry));
    animGroup.add(bermMesh);

    const vortexPivot = mountPivotAtLocal('vortex_rotor_pivot', animGroup, [0, L.vortexY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });

    const siltProfile = [
        [0, -0.02 * S],
        [L.rVortex * 0.96, evalFunnelY(L.rVortex * 0.96) - 0.03 * S],
        [L.rVortex, evalFunnelY(L.rVortex)],
        [L.rVortex * 0.76, evalFunnelY(L.rVortex * 0.76) + 0.015 * S],
        [L.rVortex * 0.50, evalFunnelY(L.rVortex * 0.50) + 0.008 * S],
        [L.rVortex * 0.24, evalFunnelY(L.rVortex * 0.24)],
        [0, 0.005 * S]
    ];
    const siltMesh = markNamedPart(makeMesh('quicksand_silt_basin', makeLatheProfile(siltProfile, 26), matSandWet));
    vortexPivot.add(siltMesh);

    const throatProfile = [
        [0, 0.002 * S],
        [L.rVortex * 0.16, 0.014 * S],
        [L.rVortex * 0.18, 0.026 * S],
        [L.rVortex * 0.09, 0.022 * S],
        [0, 0.012 * S]
    ];
    const throatMesh = makeMesh('quicksand_throat_core', makeLatheProfile(throatProfile, 18), matTimberDark);
    vortexPivot.add(throatMesh);

    const mineralPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rM = L.rVortex * 0.19;
        mineralPts.push([Math.cos(a) * rM, evalFunnelY(rM) + 0.012 * S, Math.sin(a) * rM]);
    }
    const mineralRing = makeMesh('quicksand_mineral_rift', makeTaperedTube(mineralPts, 0.022 * S, 20, 6, { closed: true }), matGlow, false);
    vortexPivot.add(mineralRing);

    for (let arm = 0; arm < 3; arm++) {
        const baseAng = (arm * Math.PI * 2) / 3;
        const spiralPts = [];
        const spiralRadii = [];
        const steps = 14;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const rCurr = L.rVortex * (0.90 - u * 0.72);
            const ang = baseAng + u * Math.PI * 1.45;
            const yCurr = evalFunnelY(rCurr) + 0.016 * S * (1 - u * 0.35);
            spiralPts.push([Math.cos(ang) * rCurr, yCurr, Math.sin(ang) * rCurr]);
            spiralRadii.push((0.068 - u * 0.036) * S);
        }
        const ridge = makeMesh(
            `vortex_sand_ridge_${arm + 1}`,
            makeTaperedTube(spiralPts, spiralRadii, 20, 7, { profile: 'd_trim', aspect: 0.62, normalHint: [0, 1, 0] }),
            arm === 0 ? matSandDry : matBubble
        );
        vortexPivot.add(ridge);
    }

    const bubbleSpecs = [
        [0.34, 0.4, 0.085], [0.58, 1.7, 0.105], [0.44, 2.9, 0.072],
        [0.68, 3.8, 0.095], [0.30, 4.9, 0.068], [0.52, 5.7, 0.082]
    ];
    for (const [idx, spec] of bubbleSpecs.entries()) {
        const [rFrac, ang, rBub] = spec;
        const rPos = L.rVortex * rFrac;
        const yPos = evalFunnelY(rPos) + rBub * 0.25 * S;
        const bGeo = makeSmoothBlob(rBub * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.08, seed: 21 + idx * 7 });
        const bub = makeMesh(`silt_bubble_${idx + 1}`, bGeo, matBubble);
        bub.position.set(Math.cos(ang) * rPos, yPos, Math.sin(ang) * rPos);
        vortexPivot.add(bub);
    }

    const duneLobes = [
        [0.35, 1.04, 0.44, 1.55, 0.58, 1.05],
        [2.05, 1.02, 0.48, 1.48, 0.62, 1.10],
        [3.65, 1.03, 0.42, 1.60, 0.54, 1.02],
        [5.15, 1.05, 0.40, 1.42, 0.56, 1.08]
    ];
    for (const [idx, dSpec] of duneLobes.entries()) {
        const [ang, rMul, rBase, sx, sy, sz] = dSpec;
        const rPos = L.rPit * rMul;
        const dGeo = makeSmoothBlob(rBase * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + idx * 11 });
        const dune = makeMesh(`rim_dune_swell_${idx + 1}`, dGeo, matSandDry);
        dune.position.set(Math.cos(ang) * rPos, L.rimH * 0.72, Math.sin(ang) * rPos);
        dune.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(dune);
    }

    const ledgeSpecs = [
        [1.18, 1.12, 0.28], [2.95, 1.10, 0.32], [4.55, 1.13, 0.26]
    ];
    for (const [idx, lSpec] of ledgeSpecs.entries()) {
        const [ang, rMul, rSize] = lSpec;
        const rPos = L.rPit * rMul;
        const lGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSize * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.45, scaleY: 0.55, scaleZ: 1.12, seed: 90 + idx * 13
        })));
        const ledge = makeMesh(`berm_sandstone_ledge_${idx + 1}`, lGeo, matBedrock);
        ledge.position.set(Math.cos(ang) * rPos, L.plinthH + 0.10 * S, Math.sin(ang) * rPos);
        ledge.rotation.set((rand() - 0.5) * 0.08, -ang, (rand() - 0.5) * 0.08);
        animGroup.add(ledge);
    }

    if (L.hasWarningSignAndDebris) {
        const signGroup = makeGroup('warning_sign_assembly');
        const signX = L.rPit * 0.72;
        const signZ = L.rPit * 0.70;
        signGroup.position.set(signX, L.rimH * 0.78, signZ);
        signGroup.rotation.set(-0.05, -0.42, 0.06);
        animGroup.add(signGroup);

        const postH = 1.48 * S;
        const postMesh = markNamedPart(makeMesh('warning_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.025 * S, 2, 2.5, 0.88)), matTimber));
        postMesh.position.set(0, postH * 0.5 - 0.16 * S, 0);
        signGroup.add(postMesh);

        const boardW = 0.86 * S, boardH = 0.46 * S, boardD = 0.08 * S;
        const boardMesh = markNamedPart(makeMesh('warning_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.02 * S, 2, 2.5)), matTimber));
        boardMesh.position.set(0.03 * S, postH - 0.36 * S, 0.08 * S);
        boardMesh.rotation.z = -0.07;
        signGroup.add(boardMesh);

        const trimTop = makeMesh('warning_sign_cap', makeRoundedBox(boardW + 0.06 * S, 0.06 * S, boardD + 0.03 * S, 0.015 * S, 1, 2.5), matTimberDark);
        trimTop.position.set(0.03 * S, postH - 0.13 * S, 0.08 * S);
        trimTop.rotation.z = -0.07;
        signGroup.add(trimTop);

        const boltGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.026 * S, 0.01 * S, 1, 2.6);
        for (const bx of [-0.26 * S, 0.28 * S]) {
            const bolt = makeMesh(`sign_rivet_${bx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
            bolt.position.set(0.03 * S + bx, postH - 0.36 * S, 0.08 * S + boardD * 0.5 + 0.008 * S);
            signGroup.add(bolt);
        }
        boltGeo.dispose();

        const signDecalMat = makeCanvasDecal('mat_pit_warning_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: '#D9A75B', primaryColor: '#4A2B16', accentColor: '#C93B4B' });
            ctx2d.fillStyle = '#F6E2B3';
            ctx2d.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
            ctx2d.strokeStyle = '#5A341B';
            ctx2d.lineWidth = Math.max(4, w * 0.025);
            ctx2d.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
            ctx2d.fillStyle = '#B82E3A';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, h * 0.24);
            ctx2d.lineTo(w * 0.34, h * 0.54);
            ctx2d.lineTo(w * 0.10, h * 0.54);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('!', w * 0.22, h * 0.44, w * 0.12);
            ctx2d.fillStyle = '#3B2112';
            ctx2d.font = `900 ${Math.round(h * 0.20)}px sans-serif`;
            ctx2d.fillText('DANGER', w * 0.62, h * 0.39, w * 0.48);
            ctx2d.fillStyle = '#8F3624';
            ctx2d.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
            ctx2d.fillText('QUICKSAND', w * 0.62, h * 0.64, w * 0.50);
        }, { width: 512, height: 256, roughness: 0.55, metalness: 0.04 });

        mountSurfaceDecal('warning_sign_face', boardMesh, signDecalMat, [boardW * 0.88, boardH * 0.84], {
            face: '+z', surfaceOffset: 0.005 * S, parent: signGroup
        });

        const armY = postH - 0.22 * S;
        const armTipX = -0.34 * S;
        makeStrutBetween('lantern_arm_bar', [0, armY, 0], [armTipX, armY + 0.04 * S, 0], 0.024 * S, matIron, { parent: signGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_arm_brace', [0, armY - 0.22 * S, 0], [armTipX * 0.65, armY + 0.02 * S, 0], 0.018 * S, matIron, { parent: signGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_chain', [armTipX, armY + 0.04 * S, 0], [armTipX, armY - 0.14 * S, 0], 0.012 * S, matIron, { parent: signGroup, embed: 0.02 * S });

        const lanY = armY - 0.26 * S;
        const lanCapProfile = [
            [0, 0.11 * S], [0.05 * S, 0.11 * S], [0.10 * S, 0.06 * S], [0.11 * S, 0.04 * S],
            [0.08 * S, 0.04 * S], [0.08 * S, -0.07 * S], [0.10 * S, -0.09 * S], [0.09 * S, -0.12 * S], [0, -0.12 * S]
        ];
        const lanBody = markNamedPart(makeMesh('sign_lantern_housing', makeLatheProfile(lanCapProfile, 12), matBrass));
        lanBody.position.set(armTipX, lanY, 0);
        signGroup.add(lanBody);

        const lanGlass = makeMesh('sign_lantern_glow', makeLatheProfile([[0, -0.06 * S], [0.072 * S, -0.06 * S], [0.076 * S, 0.045 * S], [0, 0.045 * S]], 12), matGlow, false);
        lanGlass.position.set(armTipX, lanY, 0);
        signGroup.add(lanGlass);

        const crateGroup = makeGroup('sunken_crate_assembly');
        const crateR = L.rVortex * 0.56;
        const crateAng = 2.18;
        crateGroup.position.set(Math.cos(crateAng) * crateR, evalFunnelY(crateR) + 0.02 * S, Math.sin(crateAng) * crateR);
        crateGroup.rotation.set(0.32, 0.55, -0.38);
        vortexPivot.add(crateGroup);

        const cSize = 0.56 * S;
        const crateBody = markNamedPart(makeMesh('sunken_crate_body', makeRecessedPanel(cSize, cSize * 0.85, cSize, 0.07 * S, 0.04 * S, 0.018 * S), matTimber));
        crateGroup.add(crateBody);

        const crateLid = makeMesh('sunken_crate_lid', makeRoundedBox(cSize * 1.06, 0.08 * S, cSize * 1.06, 0.02 * S, 2, 2.5), matTimberDark);
        crateLid.position.set(0, cSize * 0.44, 0);
        crateGroup.add(crateLid);

        const claspGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const clasp = makeMesh(`crate_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
            clasp.position.set(sx * cSize * 0.28, cSize * 0.36, cSize * 0.5 + 0.012 * S);
            crateGroup.add(clasp);
        }
        claspGeo.dispose();

        const wheelGroup = makeGroup('sunken_wagon_wheel');
        const wheelRPos = L.rVortex * 0.62;
        const wheelAng = 4.10;
        wheelGroup.position.set(Math.cos(wheelAng) * wheelRPos, evalFunnelY(wheelRPos) + 0.04 * S, Math.sin(wheelAng) * wheelRPos);
        wheelGroup.rotation.set(0.58, -0.65, 0.42);
        vortexPivot.add(wheelGroup);

        const rWheel = 0.42 * S;
        const rimPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            rimPts.push([Math.cos(a) * rWheel, Math.sin(a) * rWheel, 0]);
        }
        const wheelRim = markNamedPart(makeMesh('wagon_wheel_rim', makeTaperedTube(rimPts, 0.042 * S, 24, 8, { closed: true }), matTimber));
        const wheelHub = makeMesh('wagon_wheel_hub', makeLatheProfile([[0, -0.07 * S], [0.085 * S, -0.06 * S], [0.095 * S, 0], [0.085 * S, 0.06 * S], [0, 0.07 * S]], 12), matIron);
        wheelHub.rotation.x = Math.PI * 0.5;
        wheelGroup.add(wheelRim, wheelHub);
        for (let sp = 0; sp < 6; sp++) {
            const a = (sp / 6) * Math.PI * 2;
            makeStrutBetween(`wagon_spoke_${sp + 1}`, [0, 0, 0], [Math.cos(a) * rWheel, Math.sin(a) * rWheel, 0], 0.02 * S, matTimberDark, { parent: wheelGroup, embed: 0.025 * S });
        }

        const stakeX = -L.rPit * 0.68;
        const stakeZ = L.rPit * 0.72;
        const stake = makeMesh('rescue_rope_stake', makeLatheProfile([[0, -0.10 * S], [0.065 * S, -0.10 * S], [0.058 * S, 0.34 * S], [0.04 * S, 0.42 * S], [0, 0.44 * S]], 10), matTimberDark);
        stake.position.set(stakeX, L.rimH * 0.76, stakeZ);
        stake.rotation.set(0.12, 0, -0.14);
        animGroup.add(stake);

        const ropePts = [
            [stakeX - 0.06 * S, L.rimH * 0.96, stakeZ + 0.04 * S],
            [stakeX + 0.06 * S, L.rimH * 0.94, stakeZ - 0.04 * S],
            [stakeX * 0.84, L.rimH * 0.92, stakeZ * 0.84],
            [stakeX * 0.58, L.vortexY + evalFunnelY(L.rVortex * 0.62) + 0.04 * S, stakeZ * 0.56],
            [stakeX * 0.34, L.vortexY + evalFunnelY(L.rVortex * 0.35) + 0.01 * S, stakeZ * 0.34]
        ];
        const ropeMesh = markNamedPart(makeMesh('rescue_rope_line', makeTaperedTube(ropePts, 0.028 * S, 18, 7), matRope));
        animGroup.add(ropeMesh);

        addAutoCollider(signGroup, { name: 'col_warning_sign', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    if (L.hasRimRocksAndCacti) {
        const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.18 * S, 0], r: 0.42 * S },
            { op: 'add', pos: [0.34 * S, 0.10 * S, 0.14 * S], r: 0.30 * S },
            { op: 'add', pos: [-0.24 * S, 0.40 * S, -0.08 * S], r: 0.26 * S },
            { op: 'sub', pos: [0.08 * S, 0.26 * S, 0.26 * S], r: 0.16 * S }
        ], { resolution: 14, blend: 0.18, noiseAmp: 0.025, seed: 101 })));
        const rockCluster = markNamedPart(makeMesh('rim_sandstone_hoodoo', rockGeoA, matBedrock));
        rockCluster.position.set(L.rPit * 0.72, L.rimH * 0.66, -L.rPit * 0.68);
        rockCluster.rotation.y = 0.52;
        animGroup.add(rockCluster);

        const rockGeoB = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.14 * S, 0], r: 0.32 * S },
            { op: 'add', pos: [-0.24 * S, 0.08 * S, 0.10 * S], r: 0.22 * S }
        ], { resolution: 12, blend: 0.15, noiseAmp: 0.02, seed: 137 })));
        const rockSmall = makeMesh('rim_sandstone_boulder', rockGeoB, matBedrock);
        rockSmall.position.set(-L.rPit * 0.86, L.rimH * 0.62, -L.rPit * 0.42);
        rockSmall.rotation.y = -0.84;
        animGroup.add(rockSmall);

        const cactusGroup = makeGroup('rim_saguaro_cactus');
        cactusGroup.position.set(-L.rPit * 0.78, L.rimH * 0.74, L.rPit * 0.46);
        cactusGroup.rotation.y = 0.65;
        animGroup.add(cactusGroup);

        const trunkPts = [[0, -0.10 * S, 0], [0, 0.38 * S, 0], [0.02 * S, 0.84 * S, 0], [0.01 * S, 1.12 * S, 0]];
        const trunkMesh = markNamedPart(makeMesh('saguaro_trunk', makeTaperedTube(trunkPts, [0.15 * S, 0.16 * S, 0.145 * S, 0.11 * S], 14, 10), matCactus));
        cactusGroup.add(trunkMesh);

        const armLPts = [[0.06 * S, 0.44 * S, 0], [0.28 * S, 0.46 * S, 0], [0.33 * S, 0.62 * S, 0], [0.32 * S, 0.88 * S, 0]];
        const armL = makeMesh('saguaro_arm_l', makeTaperedTube(armLPts, [0.095 * S, 0.092 * S, 0.088 * S, 0.072 * S], 12, 8), matCactus);
        const armRPts = [[-0.06 * S, 0.56 * S, 0], [-0.26 * S, 0.58 * S, 0], [-0.30 * S, 0.72 * S, 0], [-0.29 * S, 0.94 * S, 0]];
        const armR = makeMesh('saguaro_arm_r', makeTaperedTube(armRPts, [0.088 * S, 0.084 * S, 0.080 * S, 0.065 * S], 12, 8), matCactus);
        cactusGroup.add(armL, armR);

        const flowerGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.15 });
        for (const [fi, fx, fy] of [[1, 0.01 * S, 1.14 * S], [2, 0.32 * S, 0.90 * S]]) {
            const fl = makeMesh(`saguaro_blossom_${fi}`, flowerGeo, matFlower);
            fl.position.set(fx, fy, 0);
            cactusGroup.add(fl);
        }
        flowerGeo.dispose();

        const padGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.42 });
        const padBase = makeMesh('prickly_pear_pad_1', padGeo, matCactus);
        padBase.position.set(L.rPit * 0.94, L.rimH * 0.88, -L.rPit * 0.18);
        padBase.rotation.set(0.08, 0.45, -0.14);
        const padTop = makeMesh('prickly_pear_pad_2', padGeo, matCactus);
        padTop.position.set(L.rPit * 0.99, L.rimH * 0.88 + 0.24 * S, -L.rPit * 0.12);
        padTop.rotation.set(-0.10, 0.92, 0.26);
        animGroup.add(padBase, padTop);
        padGeo.dispose();

        for (let rb = 0; rb < 2; rb++) {
            const offsetZ = -L.rPit * (0.86 - rb * 0.14);
            const offsetX = -L.rPit * (0.18 + rb * 0.16);
            const ribPts = [
                [offsetX, L.rimH * 0.64, offsetZ],
                [offsetX + 0.04 * S, L.rimH * 0.64 + 0.26 * S, offsetZ + 0.06 * S],
                [offsetX + 0.14 * S, L.rimH * 0.64 + 0.42 * S, offsetZ + 0.16 * S],
                [offsetX + 0.26 * S, L.rimH * 0.64 + 0.38 * S, offsetZ + 0.24 * S]
            ];
            const rib = makeMesh(`bleached_desert_rib_${rb + 1}`, makeTaperedTube(ribPts, [0.044 * S, 0.038 * S, 0.032 * S, 0.020 * S], 12, 7), matBone);
            animGroup.add(rib);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rOuter + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', vortexPivot, [0, 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });

    addCollider({
        name: 'col_pit_berm_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rimH * 0.5, 0],
        halfExtents: [L.rOuter, L.rimH * 0.5, L.rOuter],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pit_vortex_zone',
        type: 'box',
        parentNode: vortexPivot,
        center: [0, L.vortexDepth * 0.5, 0],
        halfExtents: [L.rVortex * 0.85, L.vortexDepth * 0.5 + 0.06 * S, L.rVortex * 0.85],
        layer: 'terrain'
    });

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