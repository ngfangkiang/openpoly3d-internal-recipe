// Asset: volcanic_torch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Sculpted basalt & forged-iron volcanic torch with magma core, ember cage, and skinned tassel.

export const meta = {
    id: 'volcanic_torch',
    name: 'Volcanic Torch',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'light_source', 'energy_core'],
    sceneTags: ['weapon', 'torch', 'volcanic', 'lava', 'fire', 'obsidian', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        flameStyle: { type: 'select', group: 'style', default: 'magma_core', options: ['magma_core', 'blue_sulfur', 'obsidian_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        cageWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.02 },
        hasEmberCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Forge Torch', values: { flameStyle: 'magma_core', accentColor: '', shaftLength: 0.56, cageWidth: 0.22, hasEmberCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Ember Brand', values: { flameStyle: 'obsidian_ash', accentColor: '', shaftLength: 0.44, cageWidth: 0.17, hasEmberCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Caldera Brazier Torch', values: { flameStyle: 'magma_core', accentColor: '', shaftLength: 0.72, cageWidth: 0.28, hasEmberCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sulfur Night Flare', values: { flameStyle: 'blue_sulfur', accentColor: '#00E5FF', shaftLength: 0.60, cageWidth: 0.24, hasEmberCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Obsidian Flame', values: { flameStyle: 'obsidian_ash', accentColor: '#FF6B00', shaftLength: 0.52, cageWidth: 0.26, hasEmberCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_axe', 'magma_brazier_stand', 'dungeon_wall_sconce', 'fire_resist_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flameStyle = pick(options.flameStyle, ['magma_core', 'blue_sulfur', 'obsidian_ash'], 'magma_core');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.72, 0.56);
    const cageWidth = clamp(options.cageWidth, 0.17, 0.28, 0.22);
    const hasEmberCage = options.hasEmberCage !== undefined ? Boolean(options.hasEmberCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ flameStyle, accentColor, shaftLength, cageWidth, hasEmberCage, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasEmberCage ? 'epic' : 'rare' });

    const PALETTES = {
        magma_core: {
            basalt: '#363A42', iron: '#2A2F37', brass: '#C98A3E', leather: '#5A3A22',
            tassel: '#B8342A', flameCore: '#FFE066', flameOuter: '#FF5E1A', glow: '#FF7A1A',
            ramp: ['#FFF5B8', '#FFB732', '#FF5511', '#991A08']
        },
        blue_sulfur: {
            basalt: '#2E3540', iron: '#232A36', brass: '#8FA4B8', leather: '#3B3242',
            tassel: '#2968B8', flameCore: '#D6FBFF', flameOuter: '#00C8FF', glow: '#00E5FF',
            ramp: ['#E8FFFF', '#5CEEFF', '#0099EE', '#0B357A']
        },
        obsidian_ash: {
            basalt: '#26282E', iron: '#3A3E48', brass: '#B57B45', leather: '#4A3123',
            tassel: '#8C2F2B', flameCore: '#FFD27A', flameOuter: '#E84A1A', glow: '#FF6B00',
            ramp: ['#FFE8A6', '#FF9933', '#D93B14', '#6E140B']
        }
    };
    const pal = PALETTES[flameStyle] || PALETTES.magma_core;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.030 * S,
        rShaftTop: 0.044 * S,
        rGuard: 0.068 * S,
        cageW: cageWidth * S,
        rCup: cageWidth * 0.5 * S,
        cupH: 0.135 * S,
        cageH: 0.195 * S,
        hasEmberCage
    });

    const matBasalt = makeMat('mat_torch_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_torch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_torch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_torch_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_torch_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMagma = makeMat('mat_torch_magma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlameCore = makeMat('mat_torch_flame_core', 'emissive_core', {
        color: pal.flameCore, roughness: 0.14, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const flameTex = makeVfxAlphaGradient('stylized_flame', { size: 128, colorRamp: pal.ramp, seed: 41 });
    const matFlameHalo = makeMat('mat_torch_flame_halo', 'emissive_core', {
        color: pal.flameOuter, map: flameTex, transparent: true, opacity: nightMode ? 0.82 : 0.68,
        depthWrite: false, side: THREE.DoubleSide, roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 1.35, pulseAmpRange: [0.85, 1.18] });
    registerMaterialEffect(matFlameHalo, { scrollUV: [0, -0.45], pulseHz: 2.1, pulseAmpRange: [0.88, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flameStyle] || PALETTES.magma_core;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torch_basalt) matByName.mat_torch_basalt.color.set(p.basalt);
        if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
        if (matByName.mat_torch_brass) matByName.mat_torch_brass.color.set(p.brass);
        if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
        if (matByName.mat_torch_tassel) matByName.mat_torch_tassel.color.set(p.tassel);
        if (matByName.mat_torch_magma) {
            matByName.mat_torch_magma.color.set(g);
            setDayEmissive(matByName.mat_torch_magma, g, 0.65);
            setNightEmissive(matByName.mat_torch_magma, g, 1.55);
        }
        if (matByName.mat_torch_flame_core) {
            matByName.mat_torch_flame_core.color.set(p.flameCore);
            setDayEmissive(matByName.mat_torch_flame_core, g, 0.85);
            setNightEmissive(matByName.mat_torch_flame_core, g, 1.65);
        }
        if (matByName.mat_torch_flame_halo) {
            matByName.mat_torch_flame_halo.color.set(p.flameOuter);
            setDayEmissive(matByName.mat_torch_flame_halo, g, 0.70);
            setNightEmissive(matByName.mat_torch_flame_halo, g, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matMagma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('torch_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-42, 42], z: [-42, 42] }
    }));
    const tassel = makeSkinnedTube('torch_ember_tassel', [
        [0, 0, 0], [0.007 * S, -0.064 * S, -0.009 * S], [0.013 * S, -0.132 * S, -0.015 * S]
    ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-34, 34], z: [-34, 34] } });
    }

    const guardY = gripRes.topY + 0.014 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rGrip * 1.15, -0.020 * S], [L.rGuard * 0.92, -0.008 * S],
        [L.rGuard, 0.008 * S], [L.rGuard * 0.84, 0.024 * S], [L.rShaftBot * 1.08, 0.036 * S],
        [0, 0.036 * S]
    ], 8), 0.14);
    const guardMesh = markNamedPart(makeMesh('torch_ash_guard', guardGeo, matIron));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const shaftStartY = guardY + 0.022 * S;
    const shaftBodyLen = Math.max(0.18 * S, L.shaftLen - L.gripLen * 0.55 - L.cupH * 0.65);
    const shaftEndY = shaftStartY + shaftBodyLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rShaftBot, 0], [L.rShaftBot * 1.08, shaftBodyLen * 0.22],
        [L.rShaftBot * 1.02, shaftBodyLen * 0.55], [L.rShaftTop * 0.96, shaftBodyLen * 0.84],
        [L.rShaftTop * 1.12, shaftBodyLen], [0, shaftBodyLen]
    ], 8)), 0.12);
    const shaftMesh = markNamedPart(makeMesh('torch_basalt_shaft', shaftGeo, matBasalt));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const bandFracs = [0.30, 0.72];
    for (const [bi, frac] of bandFracs.entries()) {
        const bandY = shaftStartY + shaftBodyLen * frac;
        const rBand = (L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac) + 0.009 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.015 * S], [rBand * 0.94, -0.015 * S], [rBand, -0.008 * S],
            [rBand, 0.008 * S], [rBand * 0.94, 0.015 * S], [0, 0.015 * S]
        ], 10), 0.12);
        const band = makeMesh(`torch_shaft_band_${bi + 1}`, bandGeo, matBrass);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
        bandGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const riv = makeMesh(`shaft_band_${bi + 1}_rivet_${k + 1}`, rivetGeo, matIron);
            riv.position.set(Math.cos(ang) * rBand, bandY, Math.sin(ang) * rBand);
            animGroup.add(riv);
        }
    }

    const plaqueY = shaftStartY + shaftBodyLen * 0.51;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('torch_rune_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(0, plaqueY, L.rShaftBot * 1.06);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const runeMat = makeCanvasDecal('mat_torch_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.54);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.flameCore;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('torch_rune_emblem', plaqueMesh, runeMat, [0.036 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, plaqueY + 0.022 * S, -(L.rShaftBot * 0.86)],
        [0, plaqueY + 0.018 * S, -(L.rShaftBot + 0.030 * S)],
        [0, plaqueY - 0.018 * S, -(L.rShaftBot + 0.032 * S)],
        [0, plaqueY - 0.026 * S, -(L.rShaftBot * 0.86)]
    ], [0.009 * S, 0.008 * S, 0.008 * S, 0.009 * S], 10, 6, { profile: 'rect', capEnds: true }), 0.12);
    const backHook = markNamedPart(makeMesh('torch_back_hook', hookGeo, matIron));
    animGroup.add(backHook);
    hookGeo.dispose();

    const cupBaseY = shaftEndY - 0.016 * S;
    const cupTopY = cupBaseY + L.cupH;
    const cupGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.10, 0],
        [L.rCup * 0.62, L.cupH * 0.24],
        [L.rCup * 0.94, L.cupH * 0.68],
        [L.rCup * 1.04, L.cupH * 0.92],
        [L.rCup * 0.96, L.cupH],
        [L.rCup * 0.78, L.cupH],
        [L.rCup * 0.68, L.cupH * 0.72],
        [0, L.cupH * 0.64]
    ], 10)), 0.14);
    const cupMesh = markNamedPart(makeMesh('torch_brazier_cup', cupGeo, matBasalt));
    cupMesh.position.set(0, cupBaseY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rCup * 0.80, -0.012 * S],
        [L.rCup * 1.07, -0.006 * S],
        [L.rCup * 1.10, 0.010 * S],
        [L.rCup * 0.98, 0.018 * S],
        [L.rCup * 0.80, 0.012 * S],
        [0, 0.012 * S]
    ], 12), 0.14);
    const rimMesh = markNamedPart(makeMesh('torch_brazier_rim', rimGeo, matBrass));
    rimMesh.position.set(0, cupTopY - 0.006 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matIron);
        stud.position.set(Math.cos(ang) * (L.rCup * 1.08), cupTopY - 0.003 * S, Math.sin(ang) * (L.rCup * 1.08));
        animGroup.add(stud);
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rShaftTop * 0.75, -0.025 * S],
        [L.rCup * 0.98, L.cupH * 0.78],
        [L.rCup * 1.06, L.cupH * 0.96],
        [L.rCup * 0.76, L.cupH * 0.92],
        [L.rShaftTop * 0.72, L.cupH * 0.18]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`torch_cup_buttress_${i + 1}`, finGeo, matIron);
        fin.position.set(0, cupBaseY, 0);
        fin.rotation.y = i * Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    let crownTopY = cupTopY + 0.05 * S;
    if (L.hasEmberCage) {
        const rCrown = L.rCup * 0.78;
        crownTopY = cupTopY + L.cageH;
        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, 0],
            [0.016 * S, 0],
            [0.024 * S, 0.036 * S],
            [0.004 * S, 0.068 * S],
            [-0.018 * S, 0.034 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const c = Math.cos(ang);
            const sn = Math.sin(ang);
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [c * L.rCup * 0.96, cupTopY - 0.012 * S, sn * L.rCup * 0.96],
                [c * L.rCup * 1.18, cupTopY + L.cageH * 0.36, sn * L.rCup * 1.18],
                [c * L.rCup * 1.06, cupTopY + L.cageH * 0.74, sn * L.rCup * 1.06],
                [c * rCrown, crownTopY, sn * rCrown]
            ], [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 6, { profile: 'rect', capEnds: true }), 0.14);
            const rib = makeMesh(`ember_cage_rib_${i + 1}`, ribGeo, matIron);
            animGroup.add(rib);
            ribGeo.dispose();

            const claw = makeMesh(`ember_cage_claw_${i + 1}`, clawGeo, matBrass);
            claw.position.set(c * rCrown, crownTopY - 0.006 * S, sn * rCrown);
            claw.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(claw);

            const ribRiv = makeMesh(`ember_cage_rivet_${i + 1}`, rivetGeo, matBrass);
            ribRiv.position.set(c * (L.rCup * 1.14), cupTopY + L.cageH * 0.34, sn * (L.rCup * 1.14));
            animGroup.add(ribRiv);
        }
        clawGeo.dispose();

        const crownPts = [];
        const crownSegs = 12;
        for (let i = 0; i < crownSegs; i++) {
            const a = (i / crownSegs) * Math.PI * 2;
            crownPts.push([Math.cos(a) * rCrown, crownTopY, Math.sin(a) * rCrown]);
        }
        const crownGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownPts, 0.011 * S, 20, 6, {
            closed: true, profile: 'rect'
        }), 0.14);
        const crownRing = markNamedPart(makeMesh('ember_cage_crown', crownGeo, matIron));
        animGroup.add(crownRing);
        crownGeo.dispose();
    } else {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.008 * S],
            [0.022 * S, -0.008 * S],
            [0.014 * S, 0.044 * S],
            [0, 0.072 * S],
            [-0.014 * S, 0.044 * S]
        ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const tooth = makeMesh(`obsidian_rim_tooth_${i + 1}`, toothGeo, matIron);
            tooth.position.set(Math.cos(ang) * L.rCup * 0.96, cupTopY + 0.006 * S, Math.sin(ang) * L.rCup * 0.96);
            tooth.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }
    rivetGeo.dispose();

    const coalY = cupTopY - 0.010 * S;
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCup * 0.78, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 19
    })), 0.10);
    const coalBed = markNamedPart(makeMesh('torch_coal_bed', coalGeo, matBasalt));
    coalBed.position.set(0, coalY, 0);
    animGroup.add(coalBed);
    coalGeo.dispose();

    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.024 * S, 0)), 0.12);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const rad = L.rCup * (0.28 + (i % 2) * 0.18);
        const chunk = makeMesh(`magma_ember_chunk_${i + 1}`, chunkGeo, matMagma, false);
        chunk.position.set(Math.cos(ang) * rad, coalY + 0.016 * S + (i % 2) * 0.008 * S, Math.sin(ang) * rad);
        chunk.rotation.set(rand() * 0.5, rand() * 3.1, rand() * 0.5);
        chunk.scale.setScalar(0.85 + (i % 3) * 0.18);
        animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const coreY = coalY + 0.072 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.25 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.16);
    const coreShell = makeVolumetricShellPair('volcanic_flame_core', coreCrystalGeo, matFlameCore, matFlameHalo, {
        coreScale: 0.74
    });
    coreShell.coreMesh.scale.set(0.82, 1.48, 0.82);
    coreShell.haloMesh.scale.set(1.25, 2.05, 1.25);
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    coreCrystalGeo.dispose();

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
    for (let i = 0; i < 2; i++) {
        const side = i === 0 ? 1 : -1;
        const spark = makeMesh(`volcanic_ember_spark_${i + 1}`, sparkGeo, matFlameCore, false);
        spark.position.set(side * L.rCup * 0.42, (0.065 + i * 0.048) * S, -side * L.rCup * 0.24);
        spark.userData.allowFloat = true;
        corePivot.add(spark);
    }
    sparkGeo.dispose();

    const flameH = (L.hasEmberCage ? L.cageH * 1.15 : 0.195 * S);
    const tongueConfigs = [
        { ang: 0.2, lean: 0.032 * S, hMul: 1.0, rBase: 0.030 * S },
        { ang: 2.35, lean: 0.026 * S, hMul: 0.84, rBase: 0.025 * S },
        { ang: 4.45, lean: 0.028 * S, hMul: 0.76, rBase: 0.022 * S }
    ];
    for (const [ti, cfg] of tongueConfigs.entries()) {
        const c = Math.cos(cfg.ang);
        const sn = Math.sin(cfg.ang);
        const h = flameH * cfg.hMul;
        const tongueGeo = makeTaperedTube([
            [c * L.rCup * 0.22, coalY + 0.008 * S, sn * L.rCup * 0.22],
            [c * (L.rCup * 0.26 + cfg.lean), coalY + h * 0.42, sn * (L.rCup * 0.26 + cfg.lean)],
            [-c * cfg.lean * 0.45, coalY + h * 0.78, -sn * cfg.lean * 0.45],
            [c * cfg.lean * 0.35, coalY + h, sn * cfg.lean * 0.35]
        ], [cfg.rBase, cfg.rBase * 0.78, cfg.rBase * 0.42, 0.003 * S], 10, 6, {
            profile: 'round', capEnds: true
        });
        const tongue = makeMesh(`volcanic_flame_tongue_${ti + 1}`, tongueGeo, ti === 0 ? matFlameCore : matMagma, false);
        animGroup.add(tongue);
        tongueGeo.dispose();
    }

    const tipFxY = Math.max(crownTopY + 0.04 * S, coalY + flameH + 0.02 * S);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_volcanic_torch', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}