// Asset: iron_magic_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged iron magic wand with riveted collar, runic shaft, arched iron cage,
// counter-rotating arcane orbit rings, floating volumetric core crystal, and skinned pommel tassel.

export const meta = {
    id: 'iron_magic_wand',
    name: 'Iron Magic Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'iron', 'magic', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.23, step: 0.02 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Iron Wand', values: { rarity: 'epic', accentColor: '', wandLength: 0.44, crownWidth: 0.17, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Iron Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.34, crownWidth: 0.13, hasOrbitRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Iron Scepter', values: { rarity: 'legendary', accentColor: '', wandLength: 0.56, crownWidth: 0.23, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Rune Wand', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.46, crownWidth: 0.18, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forge-Crowned Wand', values: { rarity: 'legendary', accentColor: '#FF9E2C', wandLength: 0.40, crownWidth: 0.21, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_spellbook_tome', 'iron_wizard_staff', 'mana_crystal_potion', 'mage_apprentice_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.34, 0.56, 0.44);
    const crownWidth = clamp(options.crownWidth, 0.13, 0.23, 0.17);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownWidth, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#434B56', trim: '#B4C0CE', darkIron: '#2A3038', grip: '#4E3423', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { iron: '#3C424E', trim: '#C6B08A', darkIron: '#252933', grip: '#442C36', tassel: '#7B4CE2', glow: '#B46CFF' },
        legendary: { iron: '#3A4049', trim: '#D4A24C', darkIron: '#23272F', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.185 * S,
        rGrip: 0.021 * S,
        guardW: Math.max(0.115 * S, crownWidth * 0.72 * S),
        guardH: 0.056 * S,
        guardThickX: 0.054 * S,
        plinthW: 0.072 * S,
        plinthH: 0.064 * S,
        plinthThickX: 0.058 * S,
        sealSize: 0.044 * S,
        shaftLen: wandLength * 0.62 * S,
        rShaftBase: 0.024 * S,
        rShaftMid: 0.017 * S,
        rShaftTop: 0.026 * S,
        crownH: wandLength * 0.38 * S,
        crownW: crownWidth * S,
        rCore: Math.min(0.036 * S, crownWidth * 0.21 * S),
        rRingInner: crownWidth * 0.44 * S,
        rRingOuter: crownWidth * 0.56 * S,
        rRivet: 0.0085 * S,
        tasselLen: 0.125 * S
    });

    const matIron = makeMat('mat_wand_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wand_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_wand_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wand_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_wand_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_iron) matByName.mat_wand_iron.color.set(p.iron);
        if (matByName.mat_wand_trim) matByName.mat_wand_trim.color.set(p.trim);
        if (matByName.mat_wand_dark_iron) matByName.mat_wand_dark_iron.color.set(p.darkIron);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_gem) {
            matByName.mat_wand_gem.color.set(g);
            setDayEmissive(matByName.mat_wand_gem, g, 0.38);
            setNightEmissive(matByName.mat_wand_gem, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(g);
            setDayEmissive(matByName.mat_wand_halo, g, 0.28);
            setNightEmissive(matByName.mat_wand_halo, g, 1.15);
        }
    });

    // 1. Ergonomic leather-wrapped grip & forged iron pommel (grip center locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wand_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Oversized forged iron collar guard & recessed rune medallion plinth
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.66, -0.018 * S], [0, -0.028 * S],
        [hw * 0.66, -0.018 * S], [hw, 0.016 * S], [hw * 0.84, 0.036 * S],
        [hw * 0.34, 0.022 * S], [0, 0.038 * S], [-hw * 0.34, 0.022 * S], [-hw * 0.84, 0.036 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('wand_iron_guard', guardGeo, matIron));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthThickX, L.plinthH, L.plinthW, 0.010 * S, 2, 2.5));
    const plinthMesh = markNamedPart(makeMesh('wand_guard_plinth', plinthGeo, matDarkIron));
    plinthMesh.position.set(0, guardY + 0.032 * S, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const sealMat = makeCanvasDecal('mat_wand_rune_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const r = w * 0.27;
            const x = w * 0.5 + Math.cos(a) * r;
            const y = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.36 });
    mountSurfaceDecal('wand_seal_l', plinthMesh, sealMat, [L.sealSize, L.sealSize], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('wand_seal_r', plinthMesh, sealMat, [L.sealSize, L.sealSize], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const guardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.032 * S, 0.030 * S, 0.008 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`wand_guard_cap_${sz > 0 ? 'f' : 'b'}`, guardCapGeo, matTrim);
        cap.position.set(0, guardY + 0.020 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`wand_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.005 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    guardCapGeo.dispose();

    // 3. Tapered forged iron shaft with hammered collars & inlaid rune studs
    const shaftStartY = guardY + 0.052 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.15, 0],
        [L.rShaftBase * 1.05, L.shaftLen * 0.14],
        [L.rShaftMid * 1.12, L.shaftLen * 0.36],
        [L.rShaftMid * 0.94, L.shaftLen * 0.58],
        [L.rShaftMid * 1.08, L.shaftLen * 0.78],
        [L.rShaftTop * 1.24, L.shaftLen * 0.94],
        [L.rShaftTop * 1.38, L.shaftLen],
        [0, L.shaftLen]
    ], 12, null, 38), 0.12);
    const shaftMesh = markNamedPart(makeMesh('wand_iron_shaft', shaftGeo, matIron));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bandFracs = [0.22, 0.52, 0.80];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.011 * S],
        [L.rShaftBase * 1.18, -0.011 * S],
        [L.rShaftBase * 1.28, 0],
        [L.rShaftBase * 1.18, 0.011 * S],
        [0, 0.011 * S]
    ], 10, null, 35), 0.12);
    for (let i = 0; i < bandFracs.length; i++) {
        const by = shaftStartY + L.shaftLen * bandFracs[i];
        const bandScale = 1.0 - i * 0.07;
        const band = makeMesh(`wand_shaft_collar_${i}`, bandGeo, i === 1 ? matTrim : matDarkIron);
        band.position.set(0, by, 0);
        band.scale.set(bandScale, 1, bandScale);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const ry = shaftStartY + L.shaftLen * (0.36 + (i % 2) * 0.28);
        const rad = L.rShaftMid * 1.06;
        const stud = makeMesh(`wand_shaft_rune_${i}`, runeStudGeo, matGem, false);
        stud.position.set(Math.sin(ang) * rad, ry, Math.cos(ang) * rad);
        stud.scale.set(0.85, 1.45, 0.85);
        animGroup.add(stud);
    }
    runeStudGeo.dispose();

    // 4. Forged iron crown calyx & 4-prong negative-space arcane cage
    const crownBaseY = shaftEndY - 0.012 * S;
    const cupH = 0.052 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.18, 0],
        [L.rShaftTop * 1.65, cupH * 0.45],
        [L.rShaftTop * 2.15, cupH * 0.88],
        [L.rShaftTop * 1.85, cupH],
        [0, cupH]
    ], 12, null, 35), 0.14);
    const cupMesh = markNamedPart(makeMesh('wand_crown_calyx', cupGeo, matDarkIron));
    cupMesh.position.set(0, crownBaseY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cr = L.rShaftTop * 1.72;
        const riv = makeMesh(`wand_calyx_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(a) * cr, crownBaseY + cupH * 0.58, Math.sin(a) * cr);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const coreCenterY = crownBaseY + cupH + L.crownH * 0.48;
    const cageTopY = crownBaseY + cupH + L.crownH * 0.96;
    const prongHalfW = L.crownW * 0.5;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const isMajor = i % 2 === 0;
        const outR = prongHalfW * (isMajor ? 1.0 : 0.78);
        const pts = [
            [ca * L.rShaftTop * 1.25, crownBaseY + cupH * 0.55, sa * L.rShaftTop * 1.25],
            [ca * outR * 0.95, crownBaseY + cupH + L.crownH * 0.28, sa * outR * 0.95],
            [ca * outR * 1.02, coreCenterY + L.crownH * 0.10, sa * outR * 1.02],
            [ca * outR * 0.54, cageTopY - L.crownH * 0.08, sa * outR * 0.54],
            [ca * 0.014 * S, cageTopY, sa * 0.014 * S]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            pts,
            [0.014 * S, 0.015 * S, 0.012 * S, 0.010 * S, 0.008 * S],
            12, 8, { profile: 'd_trim', aspect: 1.25 }
        ), 0.14);
        const prong = markNamedPart(makeMesh(`wand_iron_prong_${i}`, prongGeo, isMajor ? matIron : matTrim));
        animGroup.add(prong);
        prongGeo.dispose();
    }

    const apexHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    const apexHub = markNamedPart(makeMesh('wand_crown_apex_hub', apexHubGeo, matDarkIron));
    apexHub.position.set(0, cageTopY + 0.002 * S, 0);
    animGroup.add(apexHub);
    apexHubGeo.dispose();

    const finialH = 0.072 * S;
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0], [0.024 * S, 0], [0.016 * S, finialH * 0.42],
        [0, finialH], [-0.016 * S, finialH * 0.42]
    ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    const finialMesh = markNamedPart(makeMesh('wand_iron_finial', finialGeo, matIron));
    finialMesh.position.set(0, cageTopY + 0.008 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // Hero asymmetric forged iron crescent charm mounted on the +Z side of the calyx
    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.026 * S], [0.034 * S, -0.018 * S], [0.048 * S, 0.016 * S],
        [0.028 * S, 0.044 * S], [0.016 * S, 0.026 * S], [0.024 * S, 0.004 * S],
        [0.012 * S, -0.012 * S], [-0.008 * S, -0.012 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const crescentMesh = markNamedPart(makeMesh('wand_iron_crescent_crest', crescentGeo, matTrim));
    crescentMesh.position.set(0, crownBaseY + cupH * 0.65, L.rShaftTop * 1.48);
    animGroup.add(crescentMesh);
    crescentGeo.dispose();

    // 5. Floating arcane core crystal under core_pivot (with volumetric halo)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    crystalGeo.scale(0.86, 1.38, 0.86);
    const corePair = makeVolumetricShellPair('wand_arcane_core', crystalGeo, matGem, matHalo, { coreScale: 0.84 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    const coreCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCore * 0.42, 0], [L.rCore * 0.18, 0.016 * S], [0, 0.018 * S]
    ], 8, null, 35), 0.14);
    for (const sy of [-1, 1]) {
        const cCap = makeMesh(`wand_core_cap_${sy > 0 ? 'top' : 'bot'}`, coreCapGeo, matTrim);
        cCap.position.set(0, sy * (L.rCore * 1.26), 0);
        if (sy < 0) cCap.rotation.z = Math.PI;
        cCap.userData.allowFloat = true;
        corePivot.add(cCap);
    }
    coreCapGeo.dispose();

    // 6. Optional counter-rotating forged iron & brass arcane orbit rings (structure knob)
    if (hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rRingInner, 0.0075 * S, 8, 24);
        const ring1Mesh = makeMesh('wand_orbit_ring_inner', ring1Geo, matTrim);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (const sx of [-1, 1]) {
            const orb = makeMesh(`wand_ring1_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGem, false);
            orb.position.set(sx * L.rRingInner, 0, 0);
            orb.userData.allowFloat = true;
            ring1Off.add(orb);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.28, 0.22, -0.42] });
        const ring2Geo = new THREE.TorusGeometry(L.rRingOuter, 0.0068 * S, 8, 28);
        const ring2Mesh = makeMesh('wand_orbit_ring_outer', ring2Geo, matIron);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        for (const sy of [-1, 1]) {
            const stud = makeMesh(`wand_ring2_node_${sy > 0 ? 'top' : 'bot'}`, nodeGeo, matTrim);
            stud.position.set(0, sy * L.rRingOuter, 0);
            stud.userData.allowFloat = true;
            ring2Off.add(stud);
        }
        nodeGeo.dispose();
    }

    // 7. Pommel iron ring & skinned arcane cloth tassel
    const pommelRingGeo = new THREE.TorusGeometry(0.017 * S, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matIron);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_pommel_tassel', [
        [0, 0, 0], [0.007 * S, -L.tasselLen * 0.5, -0.008 * S], [0.012 * S, -L.tasselLen, -0.014 * S]
    ], [0.013 * S, 0.019 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const tipY = cageTopY + 0.008 * S + finialH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}