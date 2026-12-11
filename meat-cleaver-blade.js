// Asset: meat_cleaver_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'meat_cleaver_blade',
    name: 'Butcher Meat Cleaver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'heavy_chop', 'energy_core'],
    sceneTags: ['weapon', 'cleaver', 'axe', 'butcher', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.46, step: 0.04 },
        bladeHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.24, step: 0.02 },
        hasHangingHole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Butcher Cleaver', values: { rarity: 'rare', accentColor: '', bladeLength: 0.38, bladeHeight: 0.20, hasHangingHole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kitchen Chopper', values: { rarity: 'rare', accentColor: '', bladeLength: 0.30, bladeHeight: 0.16, hasHangingHole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Executioner Cleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.46, bladeHeight: 0.24, hasHangingHole: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Slaughterer', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.40, bladeHeight: 0.21, hasHangingHole: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Meat Splitter', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.36, bladeHeight: 0.23, hasHangingHole: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chef_hat_accessory', 'wooden_cutting_board', 'butcher_meat_hook', 'stylized_roast_chicken'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.30, 0.46, 0.38);
    const bladeHeight = clamp(options.bladeHeight, 0.16, 0.24, 0.20);
    const hasHangingHole = options.hasHangingHole !== undefined ? Boolean(options.hasHangingHole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeHeight, hasHangingHole, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', guard: '#525964', core: '#3A414A', grip: '#6E4726', glow: '#FF9E2C' },
        epic: { blade: '#C4D0DC', guard: '#D4A24C', core: '#2E333B', grip: '#5A3A22', glow: '#FF3B6B' },
        legendary: { blade: '#E2EAF4', guard: '#3A414A', core: '#232732', grip: '#2E333B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.18 * S, gripR: 0.022 * S,
        guardW: 0.065 * S, guardH: 0.038 * S, guardThickX: 0.048 * S,
        bladeLen: bladeLength * S, bladeH: bladeHeight * S, bladeThickX: 0.016 * S,
        spineThickX: 0.024 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.2);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.5);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.008 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX, L.guardH, L.guardW, 0.008 * S, 2, 2.5));
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bladeY = guardY + L.guardH * 0.5;
    const halfLen = L.bladeLen * 0.5;
    const halfH = L.bladeH * 0.5;

    const shapePoints = [
        [-L.spineThickX * 0.5, 0],
        [-L.spineThickX * 0.5, L.bladeLen],
        [L.bladeH * 0.5, L.bladeLen],
        [L.bladeH, L.bladeLen * 0.72],
        [L.bladeH, 0.04 * S],
        [0, 0]
    ];

    const bladeExtrudeGeo = makeBeveledExtrude(shapePoints, L.spineThickX, 0.006 * S, {
        axis: 'x',
        cornerRadius: 0.008 * S,
        bevelSegments: 2
    });

    const bladeGeo = bakeConvexEdgeHighlight(bladeExtrudeGeo, 0.15);
    const mainBladeMesh = markNamedPart(makeMesh('weapon_cleaver_blade_mesh', bladeGeo, matBlade));
    mainBladeMesh.position.set(0, bladeY, -L.bladeH * 0.2);
    mainBladeMesh.rotation.set(0, Math.PI / 2, 0); 
    animGroup.add(mainBladeMesh);
    bladeGeo.dispose();

    if (hasHangingHole) {
        const cylinderGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.spineThickX * 1.1, 8);
        const holeInner = makeMesh('blade_hanging_hole_rim', cylinderGeo, matCore);
        holeInner.rotation.z = Math.PI / 2;
        holeInner.position.set(0, bladeY + L.bladeLen * 0.85, -L.bladeH * 0.82);
        animGroup.add(holeInner);
        cylinderGeo.dispose();
    }

    const brandDecalMat = makeCanvasDecal('mat_cleaver_brand', (ctx, w, h) => {
        ctx.fillStyle = pal.core;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.2 });

    mountSurfaceDecal('cleaver_brand_stamp', mainBladeMesh, brandDecalMat, [0.045 * S, 0.045 * S], {
        face: '+x',
        surfaceOffset: 0.013 * S,
        parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bladeY + L.bladeLen * 0.42, 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeY + L.bladeLen, -L.bladeH * 0.5], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_cleaver_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}