// Asset: druid_living_wood_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'druid_living_wood_staff',
    name: 'Druid Living Wood Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'druid', 'nature', 'mage', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.48, max: 2.02, step: 0.09 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        bloomDensity: { type: 'select', group: 'structure', default: 'lush', options: ['pruned', 'budding', 'lush'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Elder Grove Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownWidth: 0.42, bloomDensity: 'lush', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Crook', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.30, bloomDensity: 'pruned', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archdruid Greatstaff', values: { rarity: 'legendary', accentColor: '', staffLength: 2.02, crownWidth: 0.56, bloomDensity: 'lush', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonwell Solstice Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.84, crownWidth: 0.46, bloomDensity: 'lush', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Bramble Staff', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.66, crownWidth: 0.50, bloomDensity: 'budding', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forest_druid_hero', 'spirit_stag_mount', 'nature_healing_potion', 'ancient_grove_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeTaperedTube, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeFaceted, makeVolumetricShellPair, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 2.02, 1.75);
    const crownWidth = clamp(options.crownWidth, 0.30, 0.56, 0.42);
    const bloomDensity = pick(options.bloomDensity, ['pruned', 'budding', 'lush'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, bloomDensity, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bark: '#7D5434', heartwood: '#52341E', leather: '#4B3322', brass: '#B6955A', bronzeDark: '#473D32', leaf: '#4E9A44', moss: '#3B7A3E', ribbon: '#2E7D5B', glow: '#52E582' },
        epic: { bark: '#6B4736', heartwood: '#422823', leather: '#3E2934', brass: '#C79B58', bronzeDark: '#3A323D', leaf: '#3D8C6E', moss: '#2E6B5A', ribbon: '#7D4CC9', glow: '#38E8D8' },
        legendary: { bark: '#8E5E36', heartwood: '#5A381D', leather: '#5A3A22', brass: '#D4A24C', bronzeDark: '#4A3B2C', leaf: '#56A846', moss: '#3E823A', ribbon: '#C97B2B', glow: '#76FF5C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = staffLength * S;
    const lowerLen = totalH * 0.41;
    const collarY = totalH * 0.25;
    const crownH = totalH * 0.34;
    const crownCenterY = collarY + crownH * 0.52;
    const L = strictLayout({
        S, totalH, lowerLen, collarY, crownH, crownCenterY,
        yBot: -lowerLen,
        tipY: collarY + crownH,
        crownW: crownWidth * S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        rShaft: 0.028 * S,
        collarThickX: 0.072 * S,
        rCore: 0.056 * S,
        rRing1: Math.min(crownWidth * 0.30, 0.145) * S,
        rRing2: Math.min(crownWidth * 0.23, 0.112) * S,
        hasTassel: bloomDensity !== 'pruned',
        hasFullBloom: bloomDensity === 'lush',
        hasMidBloom: bloomDensity !== 'pruned'
    });

    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark', aoMode: 'warm' });
    const matHeartwood = makeMat('mat_druid_heartwood', 'wood_natural', { color: pal.heartwood, roughness: 0.82, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_druid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matBronzeDark = makeMat('mat_druid_bronze_dark', 'metal_hardware', { color: pal.bronzeDark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matLeaf = makeMat('mat_druid_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_druid_moss', 'organic_skin', { color: pal.moss, roughness: 0.88, metalness: 0.02 });
    const matRibbon = makeMat('mat_druid_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_druid_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAura = makeMat('mat_druid_aura', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04, transparent: true, opacity: 0.26, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_heartwood) matByName.mat_druid_heartwood.color.set(p.heartwood);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_brass) matByName.mat_druid_brass.color.set(p.brass);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_moss) matByName.mat_druid_moss.color.set(p.moss);
        if (matByName.mat_druid_ribbon) matByName.mat_druid_ribbon.color.set(p.ribbon);
        if (matByName.mat_druid_gem) {
            matByName.mat_druid_gem.color.set(g);
            setDayEmissive(matByName.mat_druid_gem, g, 0.42);
            setNightEmissive(matByName.mat_druid_gem, g, 1.55);
        }
        if (matByName.mat_druid_aura) {
            matByName.mat_druid_aura.color.set(g);
            setDayEmissive(matByName.mat_druid_aura, g, 0.28);
            setNightEmissive(matByName.mat_druid_aura, g, 1.15);
        }
    });

    // 1. Ergonomic main grip centered at [0, 0, 0] + lower offhand leather wrap
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 0.94, -0.34 * S, -0.17 * S, {
        turns: 4.5, samples: 40, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matLeather)));
    offhandWrapGeo.dispose();

    // 2. Living wood gnarled main shaft (strictly centered through grip zone, organically curved above/below)
    const shaftPts = [
        [0, L.yBot + 0.05 * S, 0],
        [0.010 * S, L.yBot * 0.62, -0.014 * S],
        [0, -0.34 * S, 0],
        [0, -0.16 * S, 0],
        [0, 0, 0],
        [0, 0.14 * S, 0],
        [-0.012 * S, L.collarY * 0.68, 0.016 * S],
        [0, L.collarY + 0.04 * S, 0]
    ];
    const shaftRadii = [
        L.rShaft * 1.12, L.rShaft * 1.04, L.rShaft * 0.92, L.rShaft * 0.86,
        L.rShaft * 0.82, L.rShaft * 0.94, L.rShaft * 1.24, L.rShaft * 1.55
    ];
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 28, 12);
    animGroup.add(markNamedPart(makeMesh('staff_living_shaft', shaftGeo, matBark)));
    shaftGeo.dispose();

    // 3. Lower bronze root ferrule + 3 root-claw prongs + earth amber stone
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.012 * S], [0.036 * S, 0.068 * S],
        [0.044 * S, 0.115 * S], [0.038 * S, 0.155 * S], [0, 0.155 * S]
    ], 14);
    const ferruleMesh = markNamedPart(makeMesh('staff_lower_ferrule', ferruleGeo, matBronzeDark));
    ferruleMesh.position.set(0, L.yBot, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const baseGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const baseGem = makeMesh('staff_base_amber', baseGemGeo, matGem, false);
    baseGem.position.set(0, L.yBot + 0.036 * S, 0);
    animGroup.add(baseGem);
    baseGemGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + 0.35;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const clawGeo = makeTaperedTube([
            [ca * 0.030 * S, L.yBot + 0.165 * S, sa * 0.030 * S],
            [ca * 0.052 * S, L.yBot + 0.092 * S, sa * 0.052 * S],
            [ca * 0.028 * S, L.yBot + 0.025 * S, sa * 0.028 * S]
        ], [0.014 * S, 0.012 * S, 0.006 * S], 10, 7);
        animGroup.add(makeMesh(`staff_root_claw_${i + 1}`, clawGeo, matHeartwood));
        clawGeo.dispose();
    }

    // 4. Sculpted bronze druid collar, leaf flanges, rivets & circular Tree-of-Life crest decal
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.024 * S], [-0.056 * S, -0.036 * S], [0, -0.052 * S],
        [0.056 * S, -0.036 * S], [0.088 * S, 0.024 * S], [0.072 * S, 0.058 * S],
        [0.032 * S, 0.044 * S], [0, 0.068 * S], [-0.032 * S, 0.044 * S], [-0.072 * S, 0.058 * S]
    ], L.collarThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('staff_druid_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.96, 0.092 * S, 0.092 * S, 0.014 * S, 2, 2.5));
    const medallionHost = markNamedPart(makeMesh('staff_crest_medallion', medallionGeo, matBronzeDark));
    medallionHost.position.set(0, L.collarY + 0.048 * S, 0);
    animGroup.add(medallionHost);
    medallionGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.collarThickX * 0.48), L.collarY + 0.008 * S, sz * 0.058 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_druid_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.bronzeDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.5, h * 0.24);
        ctx2d.moveTo(w * 0.5, h * 0.54);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.44, w * 0.24, h * 0.28);
        ctx2d.moveTo(w * 0.5, h * 0.54);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.44, w * 0.76, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.24, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('staff_crest_decal_l', medallionHost, crestMat, [0.074 * S, 0.074 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_crest_decal_r', medallionHost, crestMat, [0.074 * S, 0.074 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Asymmetric living-wood cradle boughs & intertwined root tendrils (hero silhouette)
    const hw = L.crownW * 0.5;
    const primaryBoughPts = [
        [0, L.collarY + 0.03 * S, 0.012 * S],
        [0.018 * S, L.collarY + L.crownH * 0.20, hw * 0.72],
        [0.022 * S, L.collarY + L.crownH * 0.54, hw * 0.98],
        [-0.010 * S, L.collarY + L.crownH * 0.88, hw * 0.62],
        [-0.016 * S, L.collarY + L.crownH * 0.98, -hw * 0.08],
        [0.008 * S, L.collarY + L.crownH * 0.82, -hw * 0.42]
    ];
    const primaryBoughGeo = makeTaperedTube(primaryBoughPts, [
        0.044 * S, 0.042 * S, 0.036 * S, 0.028 * S, 0.020 * S, 0.011 * S
    ], 28, 10);
    animGroup.add(markNamedPart(makeMesh('staff_crown_bough_primary', primaryBoughGeo, matBark)));
    primaryBoughGeo.dispose();

    const counterBoughPts = [
        [0, L.collarY + 0.03 * S, -0.012 * S],
        [-0.018 * S, L.collarY + L.crownH * 0.18, -hw * 0.64],
        [-0.022 * S, L.collarY + L.crownH * 0.46, -hw * 0.84],
        [0.006 * S, L.collarY + L.crownH * 0.68, -hw * 0.58]
    ];
    const counterBoughGeo = makeTaperedTube(counterBoughPts, [
        0.038 * S, 0.034 * S, 0.025 * S, 0.012 * S
    ], 20, 9);
    animGroup.add(markNamedPart(makeMesh('staff_crown_bough_counter', counterBoughGeo, matBark)));
    counterBoughGeo.dispose();

    const spurPts = [
        [0.016 * S, L.collarY + L.crownH * 0.46, hw * 0.88],
        [0.036 * S, L.collarY + L.crownH * 0.62, hw * 1.12],
        [0.028 * S, L.collarY + L.crownH * 0.78, hw * 0.96]
    ];
    const spurGeo = makeTaperedTube(spurPts, [0.020 * S, 0.014 * S, 0.007 * S], 12, 8);
    animGroup.add(makeMesh('staff_crown_antler_spur', spurGeo, matHeartwood));
    spurGeo.dispose();

    // Spiral living vine wrapped around upper shaft into the cradle
    const vinePts = [];
    const vineSteps = 18;
    for (let i = 0; i <= vineSteps; i++) {
        const t = i / vineSteps;
        const y = 0.06 * S + t * (L.collarY + L.crownH * 0.24 - 0.06 * S);
        const ang = t * Math.PI * 3.2;
        const rOrbit = (L.rShaft * (1.02 + t * 0.48)) + 0.005 * S;
        vinePts.push([Math.cos(ang) * rOrbit, y, Math.sin(ang) * rOrbit]);
    }
    const vineGeo = makeTaperedTube(vinePts, [0.008 * S, 0.012 * S, 0.009 * S], 28, 7);
    animGroup.add(markNamedPart(makeMesh('staff_living_vine_coil', vineGeo, matHeartwood)));
    vineGeo.dispose();

    // Velvety moss cushions nested into the bough crotch (back & front)
    for (const [idx, pos] of [[1, [0.016 * S, L.collarY + 0.072 * S, 0.034 * S]], [2, [-0.016 * S, L.collarY + 0.064 * S, -0.032 * S]]]) {
        const mossGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.25, seed: idx * 17 });
        const mossMesh = makeMesh(`staff_moss_cushion_${idx}`, mossGeo, matMoss);
        mossMesh.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(mossMesh);
        mossGeo.dispose();
    }

    // 6. Floating Nature-Heart Crystal Core & Counter-Rotating Druid Rings
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCenterY, 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 1.48, 0.82);
    const corePair = makeVolumetricShellPair('staff_heart_crystal', coreGeo, matGem, matAura, { coreScale: 0.84, gltfSafeOpaqueCore: true });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.crownCenterY, 0.010 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.24] });
    const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0075 * S, 8, 28);
    const ring1Mesh = makeMesh('staff_astrolabe_ring_outer', ring1Geo, matBrass, false);
    ring1Mesh.userData.allowFloat = true;
    ring1Off.add(ring1Mesh);
    ring1Geo.dispose();

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.crownCenterY, 0.010 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -11, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.3, -0.32] });
    const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.006 * S, 8, 24);
    const ring2Mesh = makeMesh('staff_astrolabe_ring_inner', ring2Geo, matBronzeDark, false);
    ring2Mesh.userData.allowFloat = true;
    ring2Off.add(ring2Mesh);
    ring2Geo.dispose();

    const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 2; i++) {
        const ang = i * Math.PI + 0.5;
        const orb = makeMesh(`orb_spore_${i + 1}`, sporeGeo, matGem, false);
        orb.position.set(Math.cos(ang) * L.rRing1, 0, Math.sin(ang) * L.rRing1);
        orb.userData.allowFloat = true;
        ring1Off.add(orb);
    }
    sporeGeo.dispose();

    // 7. Sculpted Canopy Leaves & Blossom Buds (driven by bloomDensity structure knob)
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.026 * S, 0.022 * S], [0.032 * S, 0.056 * S],
        [0, 0.098 * S], [-0.032 * S, 0.056 * S], [-0.026 * S, 0.022 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);

    const leafMounts = [
        { pos: [0.024 * S, L.collarY + L.crownH * 0.56, hw * 0.96], rot: [0.35, 0.4, -0.45], s: 1.05, tier: 0 },
        { pos: [-0.022 * S, L.collarY + L.crownH * 0.48, -hw * 0.82], rot: [-0.4, -0.5, 0.45], s: 0.95, tier: 0 },
        { pos: [0.028 * S, L.collarY + L.crownH * 0.74, hw * 0.98], rot: [0.25, 0.65, -0.30], s: 0.92, tier: 1 },
        { pos: [-0.014 * S, L.collarY + L.crownH * 0.96, -hw * 0.04], rot: [0.55, 0.15, 0.35], s: 0.88, tier: 1 },
        { pos: [0.014 * S, L.collarY + L.crownH * 0.24, hw * 0.72], rot: [0.65, -0.35, -0.55], s: 1.0, tier: 1 },
        { pos: [-0.016 * S, L.collarY + L.crownH * 0.66, -hw * 0.58], rot: [-0.5, 0.3, 0.5], s: 0.86, tier: 1 },
        { pos: [0.006 * S, L.collarY + L.crownH * 0.82, -hw * 0.38], rot: [-0.35, 0.25, -0.25], s: 0.82, tier: 2 },
        { pos: [0.034 * S, L.collarY + L.crownH * 0.62, hw * 1.08], rot: [0.42, 0.85, -0.60], s: 0.90, tier: 2 },
        { pos: [-0.024 * S, L.collarY + L.crownH * 0.22, -hw * 0.62], rot: [-0.60, -0.40, 0.55], s: 0.96, tier: 2 },
        { pos: [0.018 * S, L.collarY + 0.08 * S, 0.046 * S], rot: [0.75, 0.20, -0.25], s: 0.84, tier: 2 }
    ];
    const maxTier = bloomDensity === 'lush' ? 2 : (bloomDensity === 'budding' ? 1 : 0);
    for (let i = 0; i < leafMounts.length; i++) {
        const lm = leafMounts[i];
        if (lm.tier > maxTier) continue;
        const leaf = makeMesh(`staff_canopy_leaf_${i + 1}`, leafGeo, matLeaf);
        leaf.position.set(lm.pos[0], lm.pos[1], lm.pos[2]);
        leaf.rotation.set(lm.rot[0] + (rand() - 0.5) * 0.08, lm.rot[1] + (rand() - 0.5) * 0.08, lm.rot[2] + (rand() - 0.5) * 0.08);
        leaf.scale.setScalar(lm.s);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    if (L.hasFullBloom) {
        const budGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.0, scaleY: 1.35 });
        const budPts = [
            [0.028 * S, L.collarY + L.crownH * 0.78, hw * 0.94],
            [0.008 * S, L.collarY + L.crownH * 0.82, -hw * 0.42],
            [-0.010 * S, L.collarY + L.crownH * 0.68, -hw * 0.58]
        ];
        for (let i = 0; i < budPts.length; i++) {
            const bud = makeMesh(`staff_blossom_bud_${i + 1}`, budGeo, matGem, false);
            bud.position.set(budPts[i][0], budPts[i][1], budPts[i][2]);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    // 8. Skinned Druid Ribbon Charm Tassel hanging beneath the collar
    if (L.hasTassel && roleProfile.enableTasselOrPlume !== false) {
        const charmRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const charmRing = makeMesh('staff_charm_ring', charmRingGeo, matBrass);
        charmRing.position.set(0, L.collarY - 0.044 * S, 0.052 * S);
        animGroup.add(charmRing);
        charmRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.collarY - 0.052 * S, 0.052 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_druid_ribbon', [
            [0, 0, 0], [0.008 * S, -0.068 * S, 0.012 * S], [0.014 * S, -0.145 * S, 0.018 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.24 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}