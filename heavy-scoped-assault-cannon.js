// Asset: heavy_scoped_assault_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi sci-fi heavy assault cannon with prismatic recoil barrel, modular optics, plasma capacitor core, and ergonomic two-handed sockets.

export const meta = {
    id: 'heavy_scoped_assault_cannon',
    name: 'Heavy Scoped Assault Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'rifle', 'cannon', 'assault', 'scifi', 'trooper', 'scoped', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'tactical_olive', 'arctic_spec', 'crimson_heavy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        scopeStyle: { type: 'select', group: 'structure', default: 'heavy_sniper', options: ['heavy_sniper', 'recon_holo', 'thermal_dual'] },
        hasUnderbarrel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Marksman',
            values: { colorway: 'vanguard_slate', accentColor: '', barrelLength: 0.42, scopeStyle: 'heavy_sniper', hasUnderbarrel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Carbine Breacher',
            values: { colorway: 'tactical_olive', accentColor: '', barrelLength: 0.30, scopeStyle: 'recon_holo', hasUnderbarrel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Railcannon',
            values: { colorway: 'crimson_heavy', accentColor: '#FF9E2C', barrelLength: 0.56, scopeStyle: 'heavy_sniper', hasUnderbarrel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Thermal',
            values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', barrelLength: 0.46, scopeStyle: 'thermal_dual', hasUnderbarrel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Recon',
            values: { colorway: 'arctic_spec', accentColor: '#38BDF8', barrelLength: 0.38, scopeStyle: 'thermal_dual', hasUnderbarrel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_trooper_operator', 'plasma_cell_ammo_pack', 'tactical_ammo_crate', 'holographic_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'tactical_olive', 'arctic_spec', 'crimson_heavy'], 'vanguard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const scopeStyle = pick(options.scopeStyle, ['heavy_sniper', 'recon_holo', 'thermal_dual'], 'heavy_sniper');
    const hasUnderbarrel = options.hasUnderbarrel !== undefined ? Boolean(options.hasUnderbarrel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, scopeStyle, hasUnderbarrel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_slate: { body: '#4B5563', dark: '#2A3038', metal: '#A8B5C4', rubber: '#23272E', trim: '#D4A24C', glow: '#00E5FF', lens: '#4FC3F7' },
        tactical_olive: { body: '#4F6346', dark: '#2B3128', metal: '#9AA49C', rubber: '#222622', trim: '#C9973E', glow: '#FFB020', lens: '#66E0A3' },
        arctic_spec: { body: '#DCE4EC', dark: '#363E4A', metal: '#B6C4D4', rubber: '#282E36', trim: '#2F6FD6', glow: '#38BDF8', lens: '#7DD3FC' },
        crimson_heavy: { body: '#9E343E', dark: '#2B282C', metal: '#B4BCC6', rubber: '#222124', trim: '#E0A842', glow: '#FF6B2B', lens: '#FFA45B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        recW: 0.088 * S,
        recLowerW: 0.074 * S,
        recUpperH: 0.068 * S,
        recLowerH: 0.070 * S,
        recUpperLen: 0.34 * S,
        recLowerLen: 0.29 * S,
        recUpperY: 0.142 * S,
        recLowerY: 0.086 * S,
        recCenterZ: 0.095 * S,
        railTopY: 0.180 * S,
        barrelY: 0.138 * S,
        barrelBaseZ: 0.235 * S,
        barrelLen: barrelLength * S,
        rBarrelOuter: 0.024 * S,
        rBarrelInner: 0.015 * S,
        handguardLen: barrelLength * 0.56 * S,
        handguardW: 0.094 * S,
        handguardH: 0.086 * S,
        stockRearZ: -0.275 * S,
        recoilStroke: 0.052 * S,
        foregripZ: 0.335 * S,
        foregripY: 0.036 * S,
        scopeY: 0.236 * S
    });

    const muzzleZ = L.barrelBaseZ + L.barrelLen;
    const handguardCenterZ = L.barrelBaseZ + L.handguardLen * 0.50;

    const matBody = makeMat('mat_cannon_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_cannon_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_cannon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_cannon_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03,
        microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_cannon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.78
    });
    const matLens = makeMat('mat_cannon_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.28,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_cannon_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_body) matByName.mat_cannon_body.color.set(p.body);
        if (matByName.mat_cannon_dark) matByName.mat_cannon_dark.color.set(p.dark);
        if (matByName.mat_cannon_metal) matByName.mat_cannon_metal.color.set(p.metal);
        if (matByName.mat_cannon_rubber) matByName.mat_cannon_rubber.color.set(p.rubber);
        if (matByName.mat_cannon_trim) matByName.mat_cannon_trim.color.set(p.trim);
        if (matByName.mat_cannon_lens) matByName.mat_cannon_lens.color.set(p.lens);
        if (matByName.mat_cannon_core) {
            matByName.mat_cannon_core.color.set(g);
            setDayEmissive(matByName.mat_cannon_core, g, 0.38);
            setNightEmissive(matByName.mat_cannon_core, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (Centered strictly at [0, 0, 0]) & Trigger Assembly ----
    const gripGroup = markNamedPart(makeGroup('weapon_pistol_grip'));
    const gripCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.132 * S, 0.056 * S, 0.014 * S, 2, 2.55));
    const gripCore = makeMesh('grip_handle_core', gripCoreGeo, matRubber);
    gripCore.position.set(0, -0.004 * S, -0.004 * S);
    gripCore.rotation.x = 0.24;
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripHeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.068 * S, 0.007 * S, 2, 2.4));
    const gripHeel = makeMesh('grip_base_cap', gripHeelGeo, matDark);
    gripHeel.position.set(0, -0.068 * S, -0.020 * S);
    gripHeel.rotation.x = 0.24;
    gripGroup.add(gripHeel);
    gripHeelGeo.dispose();

    const gripStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.105 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    const gripStrap = makeMesh('grip_backstrap_trim', gripStrapGeo, matBody);
    gripStrap.position.set(0, -0.006 * S, -0.028 * S);
    gripStrap.rotation.x = 0.24;
    gripGroup.add(gripStrap);
    gripStrapGeo.dispose();

    const guardPts = [
        [0.014 * S, 0.058 * S],
        [0.088 * S, 0.058 * S],
        [0.094 * S, 0.016 * S],
        [0.076 * S, 0.006 * S],
        [0.020 * S, 0.006 * S],
        [0.014 * S, 0.016 * S]
    ];
    const guardHole = [
        [0.026 * S, 0.046 * S],
        [0.074 * S, 0.046 * S],
        [0.078 * S, 0.020 * S],
        [0.026 * S, 0.020 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.024 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, holes: [guardHole]
    }), 0.10);
    const trigGuard = makeMesh('trigger_guard', trigGuardGeo, matDark);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.012 * S, 0.003 * S, 2, 2.4));
    const triggerMesh = makeMesh('trigger_blade', triggerGeo, matTrim);
    triggerMesh.position.set(0, 0.038 * S, 0.046 * S);
    triggerMesh.rotation.x = -0.32;
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // ---- 2. Multi-Layer Armored Receiver & High-Capacity Magazine ----
    const receiverGroup = markNamedPart(makeGroup('weapon_receiver'));

    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recLowerW, L.recLowerH, L.recLowerLen, 0.012 * S, 2, 2.55));
    const lowerRec = makeMesh('receiver_lower', lowerRecGeo, matDark);
    lowerRec.position.set(0, L.recLowerY, L.recCenterZ - 0.010 * S);
    receiverGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recUpperH, L.recUpperLen, 0.014 * S, 2, 2.65));
    const upperRec = markNamedPart(makeMesh('receiver_upper_shroud', upperRecGeo, matBody));
    upperRec.position.set(0, L.recUpperY, L.recCenterZ);
    receiverGroup.add(upperRec);
    upperRecGeo.dispose();

    // Side armored cheek plates + recessed cooling vents (asymmetric left telemetry vs right ejection port)
    const leftVentGeo = makeRecessedPanel(0.014 * S, 0.042 * S, 0.145 * S, 0.008 * S, 0.007 * S, 0.002 * S, { upAxis: '+x' });
    const leftVent = makeMesh('receiver_vent_l', leftVentGeo, matDark);
    leftVent.position.set(L.recW * 0.5 - 0.002 * S, L.recUpperY - 0.004 * S, L.recCenterZ + 0.068 * S);
    receiverGroup.add(leftVent);
    leftVentGeo.dispose();

    const ejectPortGeo = makeRecessedPanel(0.016 * S, 0.032 * S, 0.105 * S, 0.007 * S, 0.010 * S, 0.002 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('receiver_ejection_port', ejectPortGeo, matDark);
    ejectPort.position.set(-L.recW * 0.5 + 0.002 * S, L.recUpperY + 0.004 * S, L.recCenterZ + 0.015 * S);
    receiverGroup.add(ejectPort);
    ejectPortGeo.dispose();

    // Chunky domed receiver rivets
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.045, 0.045, 0.185]) {
            const riv = makeMesh(`rec_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round((rz + 0.1) * 100)}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.recW * 0.5 - 0.001 * S), L.recUpperY + 0.018 * S, rz * S);
            receiverGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 512px Holographic Telemetry Ammo Counter Decal on unobstructed left (+X) upper receiver
    const hudDecalMat = makeCanvasDecal('mat_cannon_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('48', 34, h * 0.44, w * 0.45);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('MK-IX', 250, h * 0.34, w * 0.44);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HVY-AP', 250, h * 0.56, w * 0.44);
        for (let i = 0; i < 8; i++) {
            ctx2d.fillStyle = i < 6 ? glowHex : '#334155';
            ctx2d.fillRect(34 + i * 56, h * 0.74, 42, 26);
        }
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_ammo_hud', upperRec, hudDecalMat, [0.098 * S, 0.044 * S], {
        face: '+x', offsetUV: [-0.088 * S, 0.002 * S], surfaceOffset: 0.0045 * S, parent: receiverGroup
    });

    // Top Picatinny Rail Spine & Teeth (Top-Down Polish)
    const railLen = L.recUpperLen + L.handguardLen * 0.72;
    const railStartZ = L.recCenterZ - L.recUpperLen * 0.46;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, railLen, 0.003 * S, 2, 2.5));
    const railBase = makeMesh('top_picatinny_rail', railBaseGeo, matDark);
    railBase.position.set(0, L.railTopY - 0.004 * S, railStartZ + railLen * 0.5);
    receiverGroup.add(railBase);
    railBaseGeo.dispose();

    const toothGeo = makeRoundedBox(0.042 * S, 0.007 * S, 0.013 * S, 0.002 * S, 1, 2.4);
    const toothCount = Math.max(8, Math.floor(railLen / (0.028 * S)));
    for (let i = 0; i < toothCount; i++) {
        const tz = railStartZ + 0.016 * S + i * ((railLen - 0.032 * S) / Math.max(1, toothCount - 1));
        const tooth = makeMesh(`rail_tooth_${i}`, toothGeo, matMetal);
        tooth.position.set(0, L.railTopY + 0.004 * S, tz);
        receiverGroup.add(tooth);
    }
    toothGeo.dispose();

    // Heavy Magazine Well & Angled High-Capacity Magazine
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.094 * S, 0.010 * S, 2, 2.5));
    const magWell = makeMesh('receiver_magwell', magWellGeo, matBody);
    magWell.position.set(0, L.recLowerY - 0.034 * S, 0.148 * S);
    receiverGroup.add(magWell);
    magWellGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.135 * S, 0.076 * S, 0.010 * S, 2, 2.55));
    const magMesh = markNamedPart(makeMesh('weapon_magazine', magGeo, matDark));
    magMesh.position.set(0, L.recLowerY - 0.095 * S, 0.158 * S);
    magMesh.rotation.x = -0.14;
    receiverGroup.add(magMesh);
    magGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.024 * S, 0.086 * S, 0.007 * S, 2, 2.4));
    const magBase = makeMesh('magazine_bumper', magBaseGeo, matTrim);
    magBase.position.set(0, L.recLowerY - 0.160 * S, 0.168 * S);
    magBase.rotation.x = -0.14;
    receiverGroup.add(magBase);
    magBaseGeo.dispose();
    animGroup.add(receiverGroup);

    // ---- 3. Heavy Tactical Buttstock (Strictly stock.z < 0, Back-3/4 Polish) ----
    const stockGroup = markNamedPart(makeGroup('weapon_buttstock'));
    const stockLen = Math.abs(L.stockRearZ) - 0.055 * S;
    const stockMidZ = -0.055 * S - stockLen * 0.5;

    const stockTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, stockLen + 0.02 * S, 0.012 * S, 2, 2.55));
    const stockTop = makeMesh('stock_main_beam', stockTopGeo, matBody);
    stockTop.position.set(0, L.recUpperY - 0.008 * S, stockMidZ);
    stockGroup.add(stockTop);
    stockTopGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, stockLen * 0.68, 0.010 * S, 2, 2.5));
    const cheekRiser = makeMesh('stock_cheek_riser', cheekGeo, matRubber);
    cheekRiser.position.set(0, L.recUpperY + 0.024 * S, stockMidZ - 0.012 * S);
    stockGroup.add(cheekRiser);
    cheekGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.152 * S, 0.032 * S, 0.011 * S, 2, 2.5));
    const buttpad = makeMesh('stock_rubber_buttpad', buttpadGeo, matRubber);
    buttpad.position.set(0, L.recUpperY - 0.048 * S, L.stockRearZ);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.138 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    const buttPlate = makeMesh('stock_rear_frame', buttPlateGeo, matDark);
    buttPlate.position.set(0, L.recUpperY - 0.046 * S, L.stockRearZ + 0.022 * S);
    stockGroup.add(buttPlate);
    buttPlateGeo.dispose();

    // Lower diagonal stock brace connecting grip rear to buttpad toe
    makeStrutBetween('stock_lower_strut', [0, 0.044 * S, -0.048 * S], [0, L.recUpperY - 0.105 * S, L.stockRearZ + 0.020 * S],
        [0.016 * S, 0.014 * S], matDark, { embed: 0.015 * S, radialSeg: 8, parent: stockGroup });

    // Rear sling swivel loop on stock
    const slingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const slingLoop = makeMesh('stock_sling_loop', slingGeo, matMetal);
    slingLoop.position.set(0, L.recUpperY - 0.118 * S, L.stockRearZ + 0.032 * S);
    slingLoop.rotation.y = Math.PI * 0.5;
    stockGroup.add(slingLoop);
    slingGeo.dispose();
    animGroup.add(stockGroup);

    // ---- 4. Forward Armored Handguard & Energy Core Bay (core_pivot) ----
    const handguardGroup = markNamedPart(makeGroup('weapon_handguard'));

    const hgShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.016 * S, 2, 2.65));
    const hgShell = makeMesh('handguard_armored_shroud', hgShellGeo, matBody);
    hgShell.position.set(0, L.barrelY - 0.006 * S, handguardCenterZ);
    handguardGroup.add(hgShell);
    hgShellGeo.dispose();

    // Left & right recessed radiator louvers on handguard
    for (const sx of [-1, 1]) {
        const louverGeo = makeRecessedPanel(0.014 * S, 0.044 * S, L.handguardLen * 0.68, 0.008 * S, 0.008 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const louver = makeMesh(`handguard_vent_${sx > 0 ? 'l' : 'r'}`, louverGeo, matDark);
        louver.position.set(sx * (L.handguardW * 0.5 - 0.002 * S), L.barrelY - 0.004 * S, handguardCenterZ + 0.010 * S);
        handguardGroup.add(louver);
        louverGeo.dispose();

        // Glowing plasma conduit strip tucked inside the vent recess
        const stripGeo = makeRoundedBox(0.006 * S, 0.010 * S, L.handguardLen * 0.52, 0.002 * S, 1, 2.2);
        const strip = makeMesh(`handguard_glow_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matCore, false);
        strip.position.set(sx * (L.handguardW * 0.5 + 0.001 * S), L.barrelY - 0.004 * S, handguardCenterZ + 0.010 * S);
        handguardGroup.add(strip);
        stripGeo.dispose();
    }

    // Front armored collar at handguard exit
    const hgCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW * 1.06, L.handguardH * 1.06, 0.028 * S, 0.010 * S, 2, 2.5));
    const hgCollar = makeMesh('handguard_front_collar', hgCollarGeo, matMetal);
    hgCollar.position.set(0, L.barrelY - 0.006 * S, L.barrelBaseZ + L.handguardLen - 0.008 * S);
    handguardGroup.add(hgCollar);
    hgCollarGeo.dispose();

    // Asymmetric side tactical laser/rangefinder module on left (+X) handguard
    const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.088 * S, 0.007 * S, 2, 2.5));
    const laserPod = makeMesh('handguard_laser_module', laserGeo, matDark);
    laserPod.position.set(L.handguardW * 0.5 + 0.012 * S, L.barrelY - 0.024 * S, handguardCenterZ + L.handguardLen * 0.16);
    handguardGroup.add(laserPod);
    laserGeo.dispose();

    const laserLensGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const laserLens = makeMesh('handguard_laser_emitter', laserLensGeo, matCore, false);
    laserLens.position.set(L.handguardW * 0.5 + 0.012 * S, L.barrelY - 0.024 * S, handguardCenterZ + L.handguardLen * 0.16 + 0.044 * S);
    handguardGroup.add(laserLens);
    laserLensGeo.dispose();
    animGroup.add(handguardGroup);

    // Energy Core Pivot (Standard role: 'energy_core') visible in upper-forward receiver bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.018 * S, L.barrelBaseZ + 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.35);
    corePivot.add(makeMesh('plasma_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.030 * S, 0.005 * S, 6, 14);
    corePivot.add(makeMesh('plasma_core_coil', coreRingGeo, matTrim));
    coreRingGeo.dispose();

    // ---- 5. Prismatic Recoil Barrel & Heavy Muzzle Brake (Slides strictly -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelBaseZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));

    // Main heavy stepped cannon barrel along +Z (watertight lathe rotated +PI/2 around X)
    const barrelPairs = [
        [0, 0],
        [L.rBarrelOuter * 1.18, 0],
        [L.rBarrelOuter * 1.18, L.barrelLen * 0.14],
        [L.rBarrelOuter * 1.0, L.barrelLen * 0.18],
        [L.rBarrelOuter * 1.0, L.barrelLen * 0.72],
        [L.rBarrelOuter * 0.86, L.barrelLen * 0.76],
        [L.rBarrelOuter * 0.86, L.barrelLen * 0.94],
        [L.rBarrelInner * 1.05, L.barrelLen * 0.94],
        [L.rBarrelInner * 0.85, L.barrelLen * 0.88],
        [0, L.barrelLen * 0.88]
    ];
    const barrelGeo = makeLatheProfile(barrelPairs, 16, null, 28);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('cannon_heavy_barrel', barrelGeo, matMetal));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Barrel cooling rings along exposed forward section
    const finStartZ = L.handguardLen + 0.018 * S;
    const finEndZ = L.barrelLen - 0.092 * S;
    if (finEndZ > finStartZ) {
        const finCount = Math.max(2, Math.min(5, Math.floor((finEndZ - finStartZ) / (0.028 * S)) + 1));
        const finGeo = makeLatheProfile([
            [0, -0.006 * S],
            [L.rBarrelOuter * 1.32, -0.006 * S],
            [L.rBarrelOuter * 1.38, 0],
            [L.rBarrelOuter * 1.32, 0.006 * S],
            [0, 0.006 * S]
        ], 14, null, 24);
        finGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < finCount; i++) {
            const fz = finStartZ + (finCount === 1 ? 0 : i * ((finEndZ - finStartZ) / (finCount - 1)));
            const fin = makeMesh(`barrel_cooling_fin_${i}`, finGeo, matDark);
            fin.position.set(0, 0, fz);
            recoilPivot.add(fin);
        }
        finGeo.dispose();
    }

    // Heavy Chamfered Muzzle Brake (Zero +Z bore obstruction)
    const brakeLen = 0.078 * S;
    const brakeZ = L.barrelLen - brakeLen * 0.45;
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.054 * S, brakeLen, 0.010 * S, 2, 2.55));
    const brakeMesh = markNamedPart(makeMesh('cannon_muzzle_brake', brakeGeo, matDark));
    brakeMesh.position.set(0, 0, brakeZ);
    recoilPivot.add(brakeMesh);
    brakeGeo.dispose();

    for (const sx of [-1, 1]) {
        const portGeo = makeRecessedPanel(0.012 * S, 0.024 * S, brakeLen * 0.62, 0.006 * S, 0.008 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const port = makeMesh(`muzzle_brake_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matTrim);
        port.position.set(sx * (0.034 * S - 0.002 * S), 0, brakeZ);
        recoilPivot.add(port);
        portGeo.dispose();
    }

    // Bore dark shadow plug seated recessed inside muzzle tip (never crosses z > muzzleZ)
    const boreGeo = makeLatheProfile([
        [0, 0], [L.rBarrelInner * 1.15, 0], [L.rBarrelInner * 1.15, 0.012 * S], [0, 0.012 * S]
    ], 12);
    boreGeo.rotateX(Math.PI * 0.5);
    const boreRing = makeMesh('muzzle_crown_ring', boreGeo, matMetal);
    boreRing.position.set(0, 0, L.barrelLen - 0.014 * S);
    recoilPivot.add(boreRing);
    boreGeo.dispose();

    // Right-side reciprocating bolt carrier & charging handle attached to recoil slide
    const handleShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    const chargingHandle = makeMesh('recoil_charging_handle', handleShaftGeo, matTrim);
    chargingHandle.position.set(-L.recW * 0.5 - 0.014 * S, 0.006 * S, -0.095 * S);
    recoilPivot.add(chargingHandle);
    handleShaftGeo.dispose();

    // ---- 6. Modular Tactical Optic Scope (3 Distinct Structural Silhouettes) ----
    const scopeGroup = markNamedPart(makeGroup('weapon_optic_scope'));

    if (scopeStyle === 'heavy_sniper') {
        // Dual chunky mounting rings clamped to top picatinny rail
        for (const [idx, rz] of [0.025, 0.165].entries()) {
            const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.028 * S, 0.008 * S, 2, 2.5));
            const mount = makeMesh(`scope_mount_ring_${idx}`, mountGeo, matMetal);
            mount.position.set(0, L.railTopY + 0.024 * S, rz * S);
            scopeGroup.add(mount);
            mountGeo.dispose();
        }

        // Long stepped heavy marksman scope tube
        const scopePairs = [
            [0, -0.055 * S],
            [0.028 * S, -0.055 * S],
            [0.028 * S, 0.005 * S],
            [0.021 * S, 0.025 * S],
            [0.021 * S, 0.195 * S],
            [0.036 * S, 0.232 * S],
            [0.036 * S, 0.295 * S],
            [0.031 * S, 0.295 * S],
            [0.031 * S, 0.275 * S],
            [0, 0.275 * S]
        ];
        const scopeTubeGeo = makeLatheProfile(scopePairs, 16, null, 28);
        scopeTubeGeo.rotateX(Math.PI * 0.5);
        const scopeTube = makeMesh('scope_main_tube', scopeTubeGeo, matDark);
        scopeTube.position.set(0, L.scopeY, 0);
        scopeGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        // Elevation & windage adjustment turrets (chunky brass/accent dials)
        const turretGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.022 * S], [0.012 * S, 0.025 * S], [0, 0.025 * S]
        ], 12);
        const topTurret = makeMesh('scope_elevation_turret', turretGeo, matTrim);
        topTurret.position.set(0, L.scopeY + 0.018 * S, 0.095 * S);
        scopeGroup.add(topTurret);

        const sideTurret = makeMesh('scope_windage_turret', turretGeo, matTrim);
        sideTurret.position.set(-0.018 * S, L.scopeY, 0.095 * S);
        sideTurret.rotation.z = Math.PI * 0.5;
        scopeGroup.add(sideTurret);
        turretGeo.dispose();

        // Glossy objective & ocular lenses
        const objLensGeo = new THREE.SphereGeometry(0.029 * S, 12, 8);
        objLensGeo.scale(1, 1, 0.35);
        const objLens = makeMesh('scope_objective_lens', objLensGeo, matLens, false);
        objLens.position.set(0, L.scopeY, 0.278 * S);
        scopeGroup.add(objLens);
        objLensGeo.dispose();

        const ocuLensGeo = new THREE.SphereGeometry(0.022 * S, 12, 8);
        ocuLensGeo.scale(1, 1, 0.32);
        const ocuLens = makeMesh('scope_ocular_lens', ocuLensGeo, matLens, false);
        ocuLens.position.set(0, L.scopeY, -0.052 * S);
        scopeGroup.add(ocuLens);
        ocuLensGeo.dispose();

        // Compact backup red-dot micro-reflex atop forward ring
        const microBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.4));
        const microBase = makeMesh('scope_backup_reflex', microBaseGeo, matBody);
        microBase.position.set(0, L.scopeY + 0.034 * S, 0.165 * S);
        scopeGroup.add(microBase);
        microBaseGeo.dispose();
    } else if (scopeStyle === 'recon_holo') {
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.125 * S, 0.006 * S, 2, 2.5));
        const riser = makeMesh('holo_rail_riser', riserGeo, matMetal);
        riser.position.set(0, L.railTopY + 0.014 * S, 0.095 * S);
        scopeGroup.add(riser);
        riserGeo.dispose();

        const hoodPts = [
            [-0.034 * S, 0], [0.034 * S, 0], [0.038 * S, 0.054 * S],
            [0.024 * S, 0.068 * S], [-0.024 * S, 0.068 * S], [-0.038 * S, 0.054 * S]
        ];
        const hoodHole = [
            [-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S],
            [0.024 * S, 0.048 * S], [0.014 * S, 0.056 * S],
            [-0.014 * S, 0.056 * S], [-0.024 * S, 0.048 * S]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.096 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2, holes: [hoodHole]
        }), 0.12);
        const hood = makeMesh('holo_armored_hood', hoodGeo, matDark);
        hood.position.set(0, L.railTopY + 0.022 * S, 0.095 * S);
        scopeGroup.add(hood);
        hoodGeo.dispose();

        const holoGlassGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const holoGlass = makeMesh('holo_reticle_glass', holoGlassGeo, matLens, false);
        holoGlass.position.set(0, L.railTopY + 0.056 * S, 0.105 * S);
        scopeGroup.add(holoGlass);
        holoGlassGeo.dispose();

        const dotGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        const dot = makeMesh('holo_emitter_dot', dotGeo, matCore, false);
        dot.position.set(0, L.railTopY + 0.056 * S, 0.105 * S);
        scopeGroup.add(dot);
        dotGeo.dispose();
    } else {
        // thermal_dual: Heavy armored twin-lens thermal rangefinder optic
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.185 * S, 0.007 * S, 2, 2.5));
        const cradle = makeMesh('thermal_rail_cradle', cradleGeo, matMetal);
        cradle.position.set(0, L.railTopY + 0.015 * S, 0.095 * S);
        scopeGroup.add(cradle);
        cradleGeo.dispose();

        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.066 * S, 0.215 * S, 0.013 * S, 2, 2.6));
        const housing = makeMesh('thermal_main_housing', housingGeo, matBody);
        housing.position.set(0, L.scopeY + 0.006 * S, 0.105 * S);
        scopeGroup.add(housing);
        housingGeo.dispose();

        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.042 * S, 0.010 * S, 2, 2.5));
        const shroud = makeMesh('thermal_front_hood', shroudGeo, matDark);
        shroud.position.set(0, L.scopeY + 0.006 * S, 0.210 * S);
        scopeGroup.add(shroud);
        shroudGeo.dispose();

        // Dual front thermal + optical lenses
        const dualLensGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        dualLensGeo.scale(1, 1, 0.35);
        for (const sx of [-1, 1]) {
            const dl = makeMesh(`thermal_front_lens_${sx > 0 ? 'l' : 'r'}`, dualLensGeo, sx > 0 ? matLens : matCore, false);
            dl.position.set(sx * 0.020 * S, L.scopeY + 0.006 * S, 0.228 * S);
            scopeGroup.add(dl);
        }
        dualLensGeo.dispose();

        const rearCupGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.032 * S], [0.020 * S, 0.032 * S], [0, 0.024 * S]
        ], 14);
        rearCupGeo.rotateX(-Math.PI * 0.5);
        const rearCup = makeMesh('thermal_eyecup', rearCupGeo, matRubber);
        rearCup.position.set(0, L.scopeY + 0.006 * S, -0.002 * S);
        scopeGroup.add(rearCup);
        rearCupGeo.dispose();
    }
    animGroup.add(scopeGroup);

    // ---- 7. Underbarrel Foregrip & Folded Stabilizer Bipod (Structural Toggle) ----
    if (hasUnderbarrel) {
        const ubGroup = markNamedPart(makeGroup('weapon_underbarrel_kit'));

        const ubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, L.handguardLen * 0.78, 0.005 * S, 2, 2.4));
        const ubRail = makeMesh('underbarrel_rail', ubRailGeo, matDark);
        ubRail.position.set(0, L.barrelY - L.handguardH * 0.5 - 0.004 * S, handguardCenterZ + 0.008 * S);
        ubGroup.add(ubRail);
        ubRailGeo.dispose();

        const fgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.105 * S, 0.048 * S, 0.013 * S, 2, 2.55));
        const fgMesh = makeMesh('underbarrel_vertical_foregrip', fgGeo, matRubber);
        fgMesh.position.set(0, L.foregripY, L.foregripZ);
        fgMesh.rotation.x = -0.16;
        ubGroup.add(fgMesh);
        fgGeo.dispose();

        const fgCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.4));
        const fgCollar = makeMesh('foregrip_clamp_collar', fgCollarGeo, matTrim);
        fgCollar.position.set(0, L.foregripY + 0.048 * S, L.foregripZ - 0.008 * S);
        ubGroup.add(fgCollar);
        fgCollarGeo.dispose();

        // Folded bipod legs tucked along left/right lower handguard
        const bipodLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.145 * S, 0.006 * S, 2, 2.4));
        const bipodFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.030 * S, 0.026 * S, 0.007 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const bLeg = makeMesh(`bipod_leg_${sx > 0 ? 'l' : 'r'}`, bipodLegGeo, matMetal);
            bLeg.position.set(sx * (L.handguardW * 0.5 + 0.006 * S), L.barrelY - 0.044 * S, L.barrelBaseZ + L.handguardLen - 0.075 * S);
            ubGroup.add(bLeg);

            const bFoot = makeMesh(`bipod_foot_${sx > 0 ? 'l' : 'r'}`, bipodFootGeo, matRubber);
            bFoot.position.set(sx * (L.handguardW * 0.5 + 0.006 * S), L.barrelY - 0.046 * S, L.barrelBaseZ + L.handguardLen - 0.148 * S);
            ubGroup.add(bFoot);
        }
        bipodLegGeo.dispose();
        bipodFootGeo.dispose();
        animGroup.add(ubGroup);
    } else {
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, L.handguardLen * 0.72, 0.008 * S, 2, 2.5));
        const pad = makeMesh('handguard_angled_grip_pad', padGeo, matRubber);
        pad.position.set(0, L.barrelY - L.handguardH * 0.5 - 0.004 * S, handguardCenterZ);
        animGroup.add(pad);
        padGeo.dispose();
    }

    // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, hasUnderbarrel ? L.foregripY : (L.barrelY - L.handguardH * 0.5 - 0.012 * S), L.foregripZ], [0, 0, 0], {
        provides: 'weapon_ranged'
    });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + 0.015 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, L.recCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'tool']
    });

    addAutoCollider([receiverGroup, gripGroup, stockGroup], {
        name: 'col_cannon_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([handguardGroup, recoilPivot], {
        name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(scopeGroup, {
        name: 'col_cannon_optic', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}