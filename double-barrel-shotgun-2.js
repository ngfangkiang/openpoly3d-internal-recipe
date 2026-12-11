// Asset: double_barrel_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'double_barrel_shotgun',
    name: 'Chunky Double Barrel Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'break_action_reload'],
    sceneTags: ['weapon', 'firearm', 'shotgun', 'ranged', 'vinyl_chibi', 'retro_tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.40, max: 0.68, step: 0.04 },
        stockStyle: { type: 'select', group: 'structure', default: 'classic_wood', options: ['classic_wood', 'tactical_skeletal', 'sawed_off'] },
        hasIronSights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Marshal Double Barrel', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.52, stockStyle: 'classic_wood', hasIronSights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sawed-Off Enforcer', values: { rarity: 'rare', accentColor: '', barrelLength: 0.40, stockStyle: 'sawed_off', hasIronSights: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Vast Desolation Longbarrel', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.68, stockStyle: 'classic_wood', hasIronSights: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Neon Breaker', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.48, stockStyle: 'tactical_skeletal', hasIronSights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steampunk Trench Gun', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.56, stockStyle: 'sawed_off', hasIronSights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'scifi_trooper_helmet', 'handheld_ammo_box', 'tactical_holster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.40, 0.68, 0.52);
    const stockStyle = pick(options.stockStyle, ['classic_wood', 'tactical_skeletal', 'sawed_off'], 'classic_wood');
    const hasIronSights = options.hasIronSights !== undefined ? Boolean(options.hasIronSights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, stockStyle, hasIronSights, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { metal: '#4A505A', trim: '#2E323A', stock: '#8E5A36', emissive: '#2F6FD6', glow: '#2F81F7' },
        epic: { metal: '#3C3F46', trim: '#1F2125', stock: '#2E2D32', emissive: '#A371F7', glow: '#A371F7' },
        legendary: { metal: '#2D3033', trim: '#D4A24C', stock: '#5E3E29', emissive: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        gripR: 0.024 * S,
        receiverW: 0.076 * S,
        receiverH: 0.092 * S,
        receiverL: 0.18 * S,
        barrelLen: barrelLength * S,
        barrelR: 0.018 * S,
        barrelGap: 0.003 * S,
        stockL: 0.28 * S,
        stockDropY: 0.078 * S
    });

    const matMetal = makeMat('mat_sht_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_sht_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.88 });
    const matStock = makeMat('mat_sht_stock', 'wood_natural', { color: pal.stock, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGrip = makeMat('mat_sht_grip', 'secondary_trim', { color: pal.stock, roughness: 0.72, metalness: 0.03, microKind: 'knurled_grip' });
    const matDecal = makeMat('mat_sht_decal', 'decal_ui', { color: '#FFF6E5', roughness: 0.50, metalness: 0.0 });
    const matCore = makeMat('mat_sht_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sht_metal) matByName.mat_sht_metal.color.set(p.metal);
        if (matByName.mat_sht_trim) matByName.mat_sht_trim.color.set(p.trim);
        if (matByName.mat_sht_stock) matByName.mat_sht_stock.color.set(p.stock);
        if (matByName.mat_sht_grip) matByName.mat_sht_grip.color.set(p.stock);
        if (matByName.mat_sht_core) {
            matByName.mat_sht_core.color.set(g);
            setDayEmissive(matByName.mat_sht_core, g, 0.2);
            setNightEmissive(matByName.mat_sht_core, g, 1.5);
        }
    });

    // 1. Grip assembly at [0,0,0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'knurled'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Receiver Block (Just in front of Grip - positive Z)
    const receiverZ = 0.08 * S;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverL, 0.015 * S, 2, 2.5));
    const receiver = markNamedPart(makeMesh('shotgun_receiver', receiverGeo, matMetal));
    receiver.position.set(0, 0.024 * S, receiverZ);
    animGroup.add(receiver);
    receiverGeo.dispose();

    // Receiver Trim Accents
    const trimPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW + 0.008 * S, L.receiverH * 0.72, L.receiverL * 0.44, 0.008 * S, 2, 2.5));
    const trimPlate = makeMesh('receiver_trim_plate', trimPlateGeo, matTrim);
    trimPlate.position.set(0, 0, 0.01 * S);
    receiver.add(trimPlate);
    trimPlateGeo.dispose();

    // Trigger Guard and Double Triggers underneath the receiver
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.038 * S, 0.076 * S, 0.006 * S, 2, 2.3));
    const triggerGuard = makeMesh('receiver_trigger_guard', triggerGuardGeo, matTrim);
    triggerGuard.position.set(0, -L.receiverH * 0.5 - 0.01 * S, -0.02 * S);
    receiver.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.022 * S, 0.01 * S, 0.002 * S, 2, 2.0));
    for (let i = 0; i < 2; i++) {
        const trigger = makeMesh(`shotgun_trigger_${i}`, triggerGeo, matTrim);
        trigger.position.set(0, -L.receiverH * 0.5 - 0.008 * S, -0.03 * S + i * 0.018 * S);
        trigger.rotation.x = -0.15;
        receiver.add(trigger);
    }
    triggerGeo.dispose();

    // 3. Stock Assembly (Aft of Grip - negative Z)
    const stockPivot = markNamedPart(makeBonePivot('stock_pivot', animGroup, [0, -0.01 * S, -0.05 * S], {
        role: 'prop_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 0] }
    }));

    if (stockStyle === 'classic_wood') {
        const classicStockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [-0.08 * S, -L.stockDropY],
            [-0.14 * S, -L.stockDropY * 1.15],
            [-0.14 * S, 0.03 * S],
            [-0.04 * S, 0.05 * S],
            [0, 0.02 * S]
        ], L.receiverW * 0.88, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
        
        const stockMesh = markNamedPart(makeMesh('shotgun_stock_wood', classicStockGeo, matStock));
        stockMesh.rotation.y = Math.PI; // Point backwards
        stockMesh.position.set(0, 0, -0.01 * S);
        stockPivot.add(stockMesh);
        classicStockGeo.dispose();

        // Shoulder buttplate
        const buttplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.94, 0.17 * S, 0.016 * S, 0.004 * S, 2, 2.5));
        const buttplate = makeMesh('shotgun_buttplate', buttplateGeo, matTrim);
        buttplate.position.set(0, -L.stockDropY * 0.56, -L.stockL);
        stockPivot.add(buttplate);
        buttplateGeo.dispose();

    } else if (stockStyle === 'tactical_skeletal') {
        const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.stockL, 0.003 * S, 2, 2.0));
        
        const topStrut = makeMesh('tactical_stock_strut_top', strutGeo, matTrim);
        topStrut.position.set(0, 0.01 * S, -L.stockL * 0.5);
        topStrut.rotation.x = 0.08;
        stockPivot.add(topStrut);

        const botStrut = makeMesh('tactical_stock_strut_bottom', strutGeo, matTrim);
        botStrut.position.set(0, -0.04 * S, -L.stockL * 0.5);
        botStrut.rotation.x = -0.15;
        stockPivot.add(botStrut);
        strutGeo.dispose();

        const tacticalButtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.72, 0.15 * S, 0.022 * S, 0.006 * S, 2, 2.5));
        const tacticalButt = makeMesh('tactical_butt', tacticalButtGeo, matMetal);
        tacticalButt.position.set(0, -0.05 * S, -L.stockL + 0.01 * S);
        stockPivot.add(tacticalButt);
        tacticalButtGeo.dispose();

    } else if (stockStyle === 'sawed_off') {
        // Very short ergonomic wooden nub handle
        const nubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [-0.05 * S, -0.06 * S],
            [-0.08 * S, -0.08 * S],
            [-0.08 * S, -0.03 * S],
            [0, 0.01 * S]
        ], L.receiverW * 0.90, 0.01 * S, { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }));

        const nubStock = markNamedPart(makeMesh('shotgun_stock_nub', nubGeo, matStock));
        nubStock.rotation.y = Math.PI;
        nubStock.position.set(0, 0, -0.005 * S);
        stockPivot.add(nubStock);
        nubGeo.dispose();
    }

    // 4. Barrel Break-Action Joint (Sits on front of Receiver, breaks downwards)
    const barrelPivotY = 0.01 * S;
    const barrelPivotZ = receiverZ + L.receiverL * 0.5;
    const barrelBreakPivot = markNamedPart(mountPivotAtLocal('barrel_break_pivot', animGroup, [0, barrelPivotY, barrelPivotZ], {
        role: 'prop_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 0] }
    }));

    // Dual Barrels (Side-by-side)
    const barrelRadius = L.barrelR;
    const barrelSpacing = barrelRadius * 2.05 + L.barrelGap;
    const barrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(barrelRadius * 2, barrelRadius * 2, L.barrelLen, barrelRadius * 0.35, 2, 2.5));

    const leftBarrel = markNamedPart(makeMesh('shotgun_barrel_l', barrelGeo, matMetal));
    leftBarrel.position.set(-barrelSpacing * 0.5, 0.016 * S, L.barrelLen * 0.5);
    barrelBreakPivot.add(leftBarrel);

    const rightBarrel = markNamedPart(makeMesh('shotgun_barrel_r', barrelGeo, matMetal));
    rightBarrel.position.set(barrelSpacing * 0.5, 0.016 * S, L.barrelLen * 0.5);
    barrelBreakPivot.add(rightBarrel);
    barrelGeo.dispose();

    // Chunky solid rib linking the two barrels
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelGap * 2.5, 0.008 * S, L.barrelLen, 0.002 * S, 2, 2.0));
    const barrelRib = makeMesh('shotgun_barrel_rib', ribGeo, matTrim);
    barrelRib.position.set(0, 0.016 * S, L.barrelLen * 0.5);
    barrelBreakPivot.add(barrelRib);
    ribGeo.dispose();

    // Wooden Forend handguard under the rear part of the barrels
    const forendL = L.receiverL * 0.95;
    const forendW = L.receiverW * 1.05;
    const forendH = L.receiverH * 0.44;
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(forendW, forendH, forendL, 0.012 * S, 2, 2.5));
    const forend = markNamedPart(makeMesh('shotgun_forend', forendGeo, matStock));
    forend.position.set(0, -0.012 * S, forendL * 0.5);
    barrelBreakPivot.add(forend);
    forendGeo.dispose();

    // 5. Iron Sights / Rail Accents
    if (hasIronSights) {
        // Rear sight block on back of receiver
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.02 * S, 0.002 * S, 2, 2.0));
        const rearSight = makeMesh('shotgun_rear_sight', rearSightGeo, matTrim);
        rearSight.position.set(0, L.receiverH * 0.5 + 0.005 * S, -0.04 * S);
        receiver.add(rearSight);
        rearSightGeo.dispose();

        // Front sight post near the muzzle on the barrel rib
        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, 0.012 * S, 0.002 * S, 2, 2.0));
        const frontSight = makeMesh('shotgun_front_sight', frontSightGeo, matTrim);
        frontSight.position.set(0, 0.016 * S + barrelRadius + 0.008 * S, L.barrelLen - 0.02 * S);
        barrelBreakPivot.add(frontSight);
        frontSightGeo.dispose();
    }

    // 6. Decal Graphics and Core Indicators
    const emblemDecal = makeCanvasDecal('mat_sht_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        // Stylized double shell crossing graphic
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.35, h * 0.22, w * 0.12, h * 0.56);
        ctx2d.fillRect(w * 0.53, h * 0.22, w * 0.12, h * 0.56);
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.25 });
    mountSurfaceDecal('receiver_emblem_l', receiver, emblemDecal, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('receiver_emblem_r', receiver, emblemDecal, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Floating micro core generator inside receiver
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', receiver, [0, L.receiverH * 0.18, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.002 * S, bobHz: 0.8 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.038 * S, 6, 1)));
    corePivot.add(makeMesh('shotgun_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    // 7. Sockets and Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', barrelBreakPivot, [0, -0.012 * S, forendL * 0.65], [0, 0, 0], { provides: 'weapon_ranged' });
    
    // Duel barrel muzzle effects sockets
    addSocket('muzzle_fx_l', barrelBreakPivot, [-barrelSpacing * 0.5, 0.016 * S, L.barrelLen + 0.01 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_projectile'] });
    addSocket('muzzle_fx_r', barrelBreakPivot, [barrelSpacing * 0.5, 0.016 * S, L.barrelLen + 0.01 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_projectile'] });

    addAutoCollider(animGroup, { name: 'col_shotgun_body', type: 'box', parentNode: receiver, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}