// Asset: crystal_greataxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed faceted crystal greataxe with open arcane eye core, sculpted cheek plates, wrapped haft & skinned tassel.

export const meta = {
    id: 'crystal_greataxe',
    name: 'Crystal Greataxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.12, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        doubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prismatic Titan Axe', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.92, bladeSpan: 0.48, doubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Bearded Cleaver', values: { rarity: 'rare', accentColor: '', shaftLength: 0.76, bladeSpan: 0.36, doubleBit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Twin-Crystal', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.12, bladeSpan: 0.62, doubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Reaver', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.96, bladeSpan: 0.52, doubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Shard Halberd', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.88, bladeSpan: 0.56, doubleBit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_battle_hammer', 'prismatic_tower_shield', 'arcane_crystal_staff', 'crystal_armor_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.76, 1.12, 0.92);
    const bladeSpan = clamp(options.bladeSpan, 0.36, 0.62, 0.48);
    const doubleBit = options.doubleBit !== undefined ? Boolean(options.doubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, doubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#4FC3F7', metal: '#B8C4D0', trim: '#7E8FA6', core: '#2A313D', shaft: '#5D4037', grip: '#3E2723', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#AB47BC', metal: '#A6B0C2', trim: '#C6934B', core: '#242232', shaft: '#4A352A', grip: '#352236', tassel: '#8E24AA', glow: '#E040FB' },
        legendary: { crystal: '#29D3E6', metal: '#DCE4EC', trim: '#D4A24C', core: '#28303B', shaft: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftBottomY = -shaftLength * 0.48 * S;
    const shaftTopY = shaftLength * 0.52 * S;
    const headCenterY = shaftTopY + 0.08 * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        shaftBottomY,
        shaftTopY,
        headCenterY,
        rShaft: 0.024 * S,
        rGrip: 0.027 * S,
        rPommel: 0.044 * S,
        rCollar: 0.042 * S,
        rCore: 0.046 * S,
        rRivet: 0.011 * S,
        bladeSpan: bladeSpan * S,
        bladeHalfH: 0.215 * S,
        bladeThickX: 0.056 * S,
        headThickX: 0.092 * S,
        headH: 0.23 * S,
        headD: 0.165 * S,
        crownH: 0.17 * S
    });

    const matCrystal = makeMat('mat_axe_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.36 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.36, nightUseAccent: true
    });
    const matMetal = makeMat('mat_axe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matShaft = makeMat('mat_axe_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_crystal) {
            matByName.mat_axe_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_axe_crystal, g, 0.08);
            setNightEmissive(matByName.mat_axe_crystal, g, 0.36);
        }
        if (matByName.mat_axe_metal) matByName.mat_axe_metal.color.set(p.metal);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.42);
            setNightEmissive(matByName.mat_axe_gem, g, 1.55);
        }
    });

    // 1. Sculpted Two-Handed Haft & Ergonomic Grip Wraps
    const haftPts = [
        [0, L.shaftBottomY],
        [L.rShaft * 0.92, L.shaftBottomY + 0.01 * S],
        [L.rGrip * 1.02, L.shaftBottomY + 0.10 * S],
        [L.rGrip * 0.98, -0.14 * S],
        [L.rShaft * 0.94, -0.09 * S],
        [L.rGrip * 1.04, 0.0],
        [L.rShaft * 0.96, 0.10 * S],
        [L.rShaft * 1.08, L.shaftTopY - 0.10 * S],
        [L.rShaft * 1.28, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.03 * S]
    ];
    const haftGeo = makeLatheProfile(haftPts, 14);
    const haftMesh = markNamedPart(makeMesh('axe_haft_core', haftGeo, matShaft));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const mainGripGeo = wrapRibbonOnSurface(L.rGrip * 1.05, -0.085 * S, 0.085 * S, {
        turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('axe_grip_main_wrap', mainGripGeo, matGrip)));
    mainGripGeo.dispose();

    const offGripY0 = L.shaftBottomY + 0.09 * S;
    const offGripY1 = Math.min(-0.145 * S, offGripY0 + 0.15 * S);
    const offGripGeo = wrapRibbonOnSurface(L.rGrip * 1.03, offGripY0, offGripY1, {
        turns: 4.5, samples: 38, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0015 * S, startDeg: 60, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('axe_grip_offhand_wrap', offGripGeo, matGrip)));
    offGripGeo.dispose();

    const bolsterSpec = [
        { name: 'axe_bolster_top', y: 0.095 * S, r: L.rGrip * 1.32, h: 0.028 * S },
        { name: 'axe_bolster_mid', y: -0.105 * S, r: L.rGrip * 1.26, h: 0.024 * S },
        { name: 'axe_bolster_bot', y: offGripY0 - 0.012 * S, r: L.rGrip * 1.34, h: 0.028 * S }
    ];
    for (const b of bolsterSpec) {
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -b.h * 0.5], [b.r * 0.88, -b.h * 0.5], [b.r, -b.h * 0.22],
            [b.r, b.h * 0.22], [b.r * 0.88, b.h * 0.5], [0, b.h * 0.5]
        ], 12), 0.12);
        const bMesh = makeMesh(b.name, bGeo, matTrim);
        bMesh.position.set(0, b.y, 0);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // 2. Sculpted Counterweight Pommel + Crystal Cap + Skinned Tassel
    const pommelTopY = L.shaftBottomY + 0.02 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [L.rPommel * 0.58, -0.088 * S], [L.rPommel * 1.08, -0.048 * S],
        [L.rPommel * 0.92, -0.015 * S], [L.rShaft * 1.36, 0.015 * S], [0, 0.02 * S]
    ], 10), 0.14);
    const pommelMesh = markNamedPart(makeMesh('axe_pommel_cap', pommelGeo, matTrim));
    pommelMesh.position.set(0, pommelTopY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelCrystalY = pommelTopY - 0.105 * S;
    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.16);
    pommelGemGeo.scale(0.85, 1.35, 0.85);
    const pommelGem = makeMesh('axe_pommel_gem', pommelGemGeo, matCrystal);
    pommelGem.position.set(0, pommelCrystalY, 0);
    animGroup.add(pommelGem);
    pommelGemGeo.dispose();

    if (roleProfile.enableTasselOrPlume || rarity !== 'rare') {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, pommelCrystalY - 0.038 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelCrystalY - 0.044 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_tassel', [
            [0, 0, 0], [0.009 * S, -0.065 * S, -0.010 * S], [0.016 * S, -0.138 * S, -0.018 * S]
        ], [0.015 * S, 0.024 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 3. Heavy Flared Neck Collar & Split-Yoke Arcane Eye Housing
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [L.rShaft * 1.18, -0.055 * S], [L.rCollar * 0.92, -0.018 * S],
        [L.rCollar * 1.32, 0.028 * S], [L.rCollar * 1.18, 0.058 * S], [0, 0.058 * S]
    ], 10), 0.14);
    const lowerCollar = markNamedPart(makeMesh('axe_head_collar_lower', collarGeo, matTrim));
    lowerCollar.position.set(0, L.headCenterY - L.headH * 0.56, 0);
    animGroup.add(lowerCollar);
    collarGeo.dispose();

    const housingBotY = L.headCenterY - L.headH * 0.34;
    const housingTopY = L.headCenterY + L.headH * 0.34;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, 0.072 * S, L.headD * 1.06, 0.014 * S, 2, 2.45), 0.14);
    const lowerYoke = markNamedPart(makeMesh('axe_head_yoke_lower', yokeGeo, matCore));
    lowerYoke.position.set(0, housingBotY, 0);
    animGroup.add(lowerYoke);
    const upperYoke = markNamedPart(makeMesh('axe_head_yoke_upper', yokeGeo, matCore));
    upperYoke.position.set(0, housingTopY, 0);
    animGroup.add(upperYoke);
    yokeGeo.dispose();

    // Front & rear structural pillars framing the open arcane crystal eye
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.88, L.headH * 0.72, 0.044 * S, 0.010 * S, 2, 2.4), 0.12);
    for (const sz of [-1, 1]) {
        const pillar = makeMesh(`axe_eye_pillar_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matCore);
        pillar.position.set(0, L.headCenterY, sz * (L.headD * 0.42));
        animGroup.add(pillar);
    }
    pillarGeo.dispose();

    // Sculpted side cheek armor plates + rivets + 256px Arcane Crystal Sigil Decals
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.headH * 0.34, L.headD * 0.86, 0.008 * S, 2, 2.4), 0.14);
    const cheekBotL = markNamedPart(makeMesh('axe_cheek_plate_l', cheekGeo, matMetal));
    cheekBotL.position.set(L.headThickX * 0.52, housingBotY, 0);
    animGroup.add(cheekBotL);
    const cheekBotR = markNamedPart(makeMesh('axe_cheek_plate_r', cheekGeo, matMetal));
    cheekBotR.position.set(-L.headThickX * 0.52, housingBotY, 0);
    animGroup.add(cheekBotR);

    const cheekTopL = makeMesh('axe_cheek_top_l', cheekGeo, matMetal);
    cheekTopL.position.set(L.headThickX * 0.52, housingTopY, 0);
    animGroup.add(cheekTopL);
    const cheekTopR = makeMesh('axe_cheek_top_r', cheekGeo, matMetal);
    cheekTopR.position.set(-L.headThickX * 0.52, housingTopY, 0);
    animGroup.add(cheekTopR);
    cheekGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_axe_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('axe_sigil_l', cheekBotL, sigilMat, [0.056 * S, 0.056 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_sigil_r', cheekBotR, sigilMat, [0.056 * S, 0.056 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`axe_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, rivetGeo, matTrim);
                riv.position.set(sx * (L.headThickX * 0.57), L.headCenterY + sy * (L.headH * 0.34), sz * (L.headD * 0.36));
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    // 4. Spinning Floating Arcane Crystal Core inside Open Eye (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    coreGeo.scale(0.88, 1.32, 0.88);
    const coreGem = makeMesh('axe_core_gem', coreGeo, matGem, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    coreGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.0055 * S, 6, 16);
    haloGeo.rotateY(Math.PI * 0.5);
    const haloMesh = makeMesh('axe_core_halo_ring', haloGeo, matTrim, false);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    // 5. Primary Sweeping Faceted Crystal Front Blade (+Z) & Stepped Inner Crystal Ridge
    const fReach = doubleBit ? L.bladeSpan * 0.58 : L.bladeSpan * 0.72;
    const fH = L.bladeHalfH;
    const frontBladePts = [
        [0.055 * S, -fH * 0.42],
        [fReach * 0.48, -fH * 0.68],
        [fReach * 0.88, -fH * 1.05],
        [fReach * 1.04, -fH * 0.52],
        [fReach * 1.08, 0.0],
        [fReach * 1.00, fH * 0.54],
        [fReach * 0.82, fH * 0.96],
        [fReach * 0.44, fH * 0.64],
        [0.055 * S, fH * 0.40]
    ];
    const frontBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        frontBladePts, L.bladeThickX, 0.015 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    )), 0.18);
    const frontBlade = markNamedPart(makeMesh('axe_blade_front_main', frontBladeGeo, matCrystal));
    frontBlade.position.set(0, L.headCenterY, 0);
    animGroup.add(frontBlade);
    frontBladeGeo.dispose();

    const frontRidgePts = [
        [0.068 * S, -fH * 0.28],
        [fReach * 0.62, -fH * 0.56],
        [fReach * 0.76, 0.0],
        [fReach * 0.60, fH * 0.52],
        [0.068 * S, fH * 0.28]
    ];
    const frontRidgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        frontRidgePts, L.bladeThickX + 0.018 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    )), 0.16);
    const frontRidge = makeMesh('axe_blade_front_ridge', frontRidgeGeo, matGem);
    frontRidge.position.set(0, L.headCenterY, 0);
    animGroup.add(frontRidge);
    frontRidgeGeo.dispose();

    const frontClampPts = [
        [0.045 * S, -fH * 0.48],
        [fReach * 0.36, -fH * 0.56],
        [fReach * 0.44, -fH * 0.22],
        [fReach * 0.38, 0.0],
        [fReach * 0.44, fH * 0.22],
        [fReach * 0.36, fH * 0.54],
        [0.045 * S, fH * 0.46]
    ];
    const frontClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        frontClampPts, L.bladeThickX + 0.032 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }
    ), 0.14);
    const frontClamp = markNamedPart(makeMesh('axe_blade_front_clamp', frontClampGeo, matMetal));
    frontClamp.position.set(0, L.headCenterY, 0);
    animGroup.add(frontClamp);
    frontClampGeo.dispose();

    // 6. Structure Knob (`doubleBit`): Twin Crystal Rear Bit OR Heavy Crystal Back-Spike (-Z)
    if (doubleBit) {
        const rReach = L.bladeSpan * 0.52;
        const rH = L.bladeHalfH * 0.90;
        const rearBladePts = [
            [-0.055 * S, -rH * 0.40],
            [-rReach * 0.46, -rH * 0.62],
            [-rReach * 0.84, -rH * 0.96],
            [-rReach * 1.02, -rH * 0.46],
            [-rReach * 1.06, 0.0],
            [-rReach * 0.98, rH * 0.48],
            [-rReach * 0.80, rH * 0.92],
            [-rReach * 0.44, rH * 0.60],
            [-0.055 * S, rH * 0.38]
        ];
        const rearBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
            rearBladePts, L.bladeThickX * 0.96, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
        )), 0.18);
        const rearBlade = markNamedPart(makeMesh('axe_blade_rear_main', rearBladeGeo, matCrystal));
        rearBlade.position.set(0, L.headCenterY, 0);
        animGroup.add(rearBlade);
        rearBladeGeo.dispose();

        const rearRidgePts = [
            [-0.068 * S, -rH * 0.25],
            [-rReach * 0.58, -rH * 0.50],
            [-rReach * 0.72, 0.0],
            [-rReach * 0.56, rH * 0.48],
            [-0.068 * S, rH * 0.25]
        ];
        const rearRidgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
            rearRidgePts, L.bladeThickX + 0.014 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
        )), 0.16);
        const rearRidge = makeMesh('axe_blade_rear_ridge', rearRidgeGeo, matGem);
        rearRidge.position.set(0, L.headCenterY, 0);
        animGroup.add(rearRidge);
        rearRidgeGeo.dispose();

        const rearClampPts = [
            [-0.045 * S, -rH * 0.46],
            [-rReach * 0.34, -rH * 0.52],
            [-rReach * 0.40, 0.0],
            [-rReach * 0.34, rH * 0.50],
            [-0.045 * S, rH * 0.44]
        ];
        const rearClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            rearClampPts, L.bladeThickX + 0.028 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }
        ), 0.14);
        const rearClamp = markNamedPart(makeMesh('axe_blade_rear_clamp', rearClampGeo, matMetal));
        rearClamp.position.set(0, L.headCenterY, 0);
        animGroup.add(rearClamp);
        rearClampGeo.dispose();
    } else {
        const spikeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, 0.105 * S, 0.088 * S, 0.014 * S, 2, 2.4), 0.14);
        const spikeBase = markNamedPart(makeMesh('axe_back_spike_base', spikeBaseGeo, matMetal));
        spikeBase.position.set(0, L.headCenterY, -L.headD * 0.58);
        animGroup.add(spikeBase);
        spikeBaseGeo.dispose();

        const spikePts = [
            [-0.08 * S, -0.048 * S],
            [-0.22 * S, -0.024 * S],
            [-0.28 * S, 0.022 * S],
            [-0.19 * S, 0.052 * S],
            [-0.08 * S, 0.048 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
            spikePts, L.bladeThickX * 0.85, 0.012 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
        )), 0.18);
        const spikeMesh = markNamedPart(makeMesh('axe_back_spike_crystal', spikeGeo, matCrystal));
        spikeMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();
    }

    // 7. Crown Finial Crystal Spear-Tip (+Y) & Asymmetric Collar Crystal Shards
    const crownBaseY = L.headCenterY + L.headH * 0.50;
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCollar * 1.15, 0], [L.rCollar * 0.96, 0.036 * S], [L.rCollar * 0.68, 0.056 * S], [0, 0.056 * S]
    ], 10), 0.14);
    const crownCollar = markNamedPart(makeMesh('axe_crown_collar', crownCollarGeo, matTrim));
    crownCollar.position.set(0, crownBaseY, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownPts = [
        [-0.038 * S, 0.0],
        [0.038 * S, 0.0],
        [0.046 * S, L.crownH * 0.34],
        [0.0, L.crownH],
        [-0.046 * S, L.crownH * 0.34]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        crownPts, 0.048 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
    )), 0.18);
    const crownCrystal = markNamedPart(makeMesh('axe_crown_crystal', crownGeo, matCrystal));
    crownCrystal.position.set(0, crownBaseY + 0.035 * S, 0);
    animGroup.add(crownCrystal);
    crownGeo.dispose();

    // Hero Asymmetry: Clustered crystal shards sprouting from the lower-front collar
    const shardGeoA = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.16);
    shardGeoA.scale(0.62, 2.0, 0.62);
    const shardA = makeMesh('axe_collar_shard_a', shardGeoA, matCrystal);
    shardA.position.set(0.022 * S, L.headCenterY - L.headH * 0.52, 0.044 * S);
    shardA.rotation.set(0.42, 0.15, -0.28);
    animGroup.add(shardA);
    shardGeoA.dispose();

    const shardGeoB = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
    shardGeoB.scale(0.58, 1.75, 0.58);
    const shardB = makeMesh('axe_collar_shard_b', shardGeoB, matGem);
    shardB.position.set(-0.016 * S, L.headCenterY - L.headH * 0.58, 0.036 * S);
    shardB.rotation.set(0.55, -0.22, 0.34);
    animGroup.add(shardB);
    shardGeoB.dispose();

    // 8. Standard Sockets & Analytical Colliders
    const tipY = crownBaseY + 0.035 * S + L.crownH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, (offGripY0 + offGripY1) * 0.5, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}