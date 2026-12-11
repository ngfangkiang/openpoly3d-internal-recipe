// Asset: tactical_light_machine_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center [0,0,0]
// Features: strict +Z bore corridor, -Z prismatic recoil slide, 3 ammo feed systems, deployable bipod & holo optic

export const meta = {
    id: 'tactical_light_machine_gun',
    name: 'Tactical Light Machine Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_weapon', 'recoil_slide', 'bipod_deployable'],
    sceneTags: ['weapon', 'firearm', 'lmg', 'light_machine_gun', 'tactical', 'military', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        ammoFeedStyle: { type: 'select', group: 'structure', default: 'box_belt', options: ['box_belt', 'drum_mag', 'compact_mag'] },
        hasBipodAndOptic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Squad Automatic LMG', values: { rarity: 'rare', accentColor: '', barrelLength: 0.42, ammoFeedStyle: 'box_belt', hasBipodAndOptic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Para Assault Carbine', values: { rarity: 'common', accentColor: '', barrelLength: 0.30, ammoFeedStyle: 'compact_mag', hasBipodAndOptic: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Support Saw', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, ammoFeedStyle: 'box_belt', hasBipodAndOptic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Spec-Drum', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.44, ammoFeedStyle: 'drum_mag', hasBipodAndOptic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Drum Gunner', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.38, ammoFeedStyle: 'drum_mag', hasBipodAndOptic: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_ballistic_shield', 'combat_trooper_helmet', 'belt_fed_ammo_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const ammoFeedStyle = pick(options.ammoFeedStyle, ['box_belt', 'drum_mag', 'compact_mag'], 'box_belt');
    const hasBipodAndOptic = options.hasBipodAndOptic !== undefined ? Boolean(options.hasBipodAndOptic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, ammoFeedStyle, hasBipodAndOptic, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        common: { body: '#525964', steel: '#8E99A8', core: '#2E333B', brass: '#C89B42', grip: '#2C3036', cloth: '#4E5D46', glow: '#4ADE80' },
        rare: { body: '#4A5A46', steel: '#9AA6B4', core: '#2C313A', brass: '#D4A24C', grip: '#2A2E34', cloth: '#3B4D36', glow: '#38BDF8' },
        epic: { body: '#3B4352', steel: '#B4C0CE', core: '#222630', brass: '#D9A441', grip: '#262930', cloth: '#463C5A', glow: '#00E5FF' },
        legendary: { body: '#C69E58', steel: '#CBD5E1', core: '#2A2E35', brass: '#E8B84B', grip: '#362B24', cloth: '#7A5430', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenScaled = barrelLength * S;
    const handguardLenScaled = clamp(barrelLength * 0.58, 0.19, 0.30, 0.24) * S;
    const recFrontZ = 0.26 * S;
    const recBackZ = -0.065 * S;
    const barrelStartZ = recFrontZ - 0.015 * S;
    const muzzleBrakeLen = 0.068 * S;
    const barrelTipZ = barrelStartZ + barrelLenScaled;
    const muzzleEndZ = barrelTipZ + muzzleBrakeLen;

    const L = strictLayout({
        S,
        recW: 0.088 * S,
        recH: 0.098 * S,
        recLen: recFrontZ - recBackZ,
        recFrontZ,
        recBackZ,
        recMidZ: (recFrontZ + recBackZ) * 0.5,
        recY: 0.098 * S,
        recTopY: 0.098 * S + 0.049 * S,
        recBotY: 0.098 * S - 0.049 * S,
        barrelY: 0.114 * S,
        barrelStartZ,
        barrelLen: barrelLenScaled,
        barrelTipZ,
        muzzleBrakeLen,
        muzzleEndZ,
        rBarrel: 0.0165 * S,
        rGasTube: 0.0105 * S,
        rMuzzle: 0.0235 * S,
        handguardLen: handguardLenScaled,
        handguardMidZ: recFrontZ + handguardLenScaled * 0.5 - 0.012 * S,
        handguardW: 0.078 * S,
        handguardH: 0.078 * S,
        handguardBotY: 0.114 * S - 0.046 * S,
        foregripZ: recFrontZ + handguardLenScaled * 0.46,
        foregripY: 0.016 * S,
        stockBackZ: -0.315 * S,
        boltZ: 0.135 * S,
        recoilStroke: 0.068 * S,
        opticZ: 0.065 * S,
        railTopY: 0.166 * S,
        bipodZ: recFrontZ + handguardLenScaled - 0.028 * S,
        bipodLen: 0.215 * S,
        ammoZ: 0.165 * S,
        rDrum: 0.078 * S,
        rRivet: 0.0075 * S
    });

    const matBody = makeMat('mat_lmg_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_lmg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_lmg_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_lmg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_lmg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCloth = makeMat('mat_lmg_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lmg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_lmg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lmg_body) matByName.mat_lmg_body.color.set(p.body);
        if (matByName.mat_lmg_steel) matByName.mat_lmg_steel.color.set(p.steel);
        if (matByName.mat_lmg_core) matByName.mat_lmg_core.color.set(p.core);
        if (matByName.mat_lmg_brass) matByName.mat_lmg_brass.color.set(p.brass);
        if (matByName.mat_lmg_grip) matByName.mat_lmg_grip.color.set(p.grip);
        if (matByName.mat_lmg_cloth) matByName.mat_lmg_cloth.color.set(p.cloth);
        if (matByName.mat_lmg_glow) {
            matByName.mat_lmg_glow.color.set(g);
            setDayEmissive(matByName.mat_lmg_glow, g, 0.38);
            setNightEmissive(matByName.mat_lmg_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGroup = markNamedPart(makeGroup('lmg_grip_assembly'));
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.065 * S], [0.026 * S, 0.065 * S], [0.018 * S, -0.008 * S],
        [0.004 * S, -0.072 * S], [-0.044 * S, -0.068 * S], [-0.028 * S, -0.004 * S]
    ], 0.044 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.10);
    gripGroup.add(makeMesh('lmg_pistol_grip', gripGeo, matGrip));
    gripGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.058 * S, 0.005 * S, 2, 2.5));
    const gripBase = makeMesh('lmg_grip_baseplate', gripBaseGeo, matCore);
    gripBase.position.set(0, -0.070 * S, -0.020 * S);
    gripGroup.add(gripBase);
    gripBaseGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, 0.056 * S], [0.095 * S, 0.056 * S], [0.088 * S, 0.008 * S],
        [0.015 * S, 0.006 * S], [0.015 * S, 0.019 * S], [0.074 * S, 0.021 * S],
        [0.078 * S, 0.044 * S], [0.015 * S, 0.044 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    gripGroup.add(makeMesh('lmg_trigger_guard', trigGuardGeo, matCore));
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.038 * S, 0.052 * S], [0.050 * S, 0.052 * S], [0.044 * S, 0.024 * S], [0.032 * S, 0.028 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    gripGroup.add(makeMesh('lmg_trigger_blade', triggerGeo, matSteel));
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Main Receiver, Feed Tray Cover, Side Vents & Tactical Decal
    const recGroup = markNamedPart(makeGroup('lmg_receiver_group'));
    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, L.recH * 0.68, L.recLen * 0.96, 0.012 * S, 2, 2.55), 0.12);
    const lowerRec = makeMesh('lmg_lower_receiver', lowerRecGeo, matCore);
    lowerRec.position.set(0, L.recY - 0.012 * S, L.recMidZ);
    recGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.66, L.recLen, 0.014 * S, 2, 2.55), 0.14);
    const upperRec = makeMesh('lmg_upper_receiver', upperRecGeo, matBody);
    upperRec.position.set(0, L.recY + 0.018 * S, L.recMidZ);
    recGroup.add(upperRec);
    upperRecGeo.dispose();

    const feedCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, 0.030 * S, L.recLen * 0.86, 0.009 * S, 2, 2.5), 0.14);
    const feedCover = makeMesh('lmg_feed_tray_cover', feedCoverGeo, matBody);
    feedCover.position.set(0, L.recTopY + 0.006 * S, L.recMidZ + 0.006 * S);
    recGroup.add(feedCover);
    feedCoverGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, L.recLen * 0.78, 0.004 * S, 2, 2.6), 0.14);
    const topRail = makeMesh('lmg_top_picatinny_rail', topRailGeo, matCore);
    topRail.position.set(0, L.railTopY - 0.004 * S, L.recMidZ + 0.008 * S);
    recGroup.add(topRail);
    topRailGeo.dispose();

    const railLugGeo = makeRoundedBox(0.038 * S, 0.007 * S, 0.011 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const lug = makeMesh(`lmg_rail_lug_${i}`, railLugGeo, matSteel);
        lug.position.set(0, L.railTopY + 0.004 * S, L.recBackZ + 0.055 * S + i * 0.028 * S);
        recGroup.add(lug);
    }
    railLugGeo.dispose();

    // Recessed ejection port (-X) and recessed feed-side plate (+X), strictly proud of receiver walls
    const ejectPortGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.040 * S, 0.105 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' }), 0.12);
    const ejectPort = makeMesh('lmg_ejection_port', ejectPortGeo, matCore);
    ejectPort.position.set(-(L.recW * 0.5 + 0.005 * S), L.barrelY - 0.002 * S, L.boltZ);
    recGroup.add(ejectPort);
    ejectPortGeo.dispose();

    const feedPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.044 * S, 0.115 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' }), 0.12);
    const feedPlate = makeMesh('lmg_feed_side_panel', feedPlateGeo, matCore);
    feedPlate.position.set(L.recW * 0.5 + 0.005 * S, L.recY + 0.010 * S, L.recMidZ + 0.025 * S);
    recGroup.add(feedPlate);
    feedPlateGeo.dispose();

    // Receiver rivets (1.6x chunky vinyl hardware)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [L.recBackZ + 0.032 * S, L.recFrontZ - 0.032 * S].entries()) {
            const riv = makeMesh(`lmg_rec_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.recW * 0.50), L.recY + 0.032 * S, rz);
            recGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 512px Tactical Spec Marking Decal on unobstructed rear-left (+X) upper receiver
    const specDecalMat = makeCanvasDecal('mat_lmg_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 18, h - 60);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('M249-V', 64, 92, w - 90);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('5.56 SAW', 64, 148, w - 90);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('lmg_receiver_decal', upperRec, specDecalMat, [0.095 * S, 0.036 * S], {
        face: '+x', offsetUV: [-0.075 * S, 0.004 * S], surfaceOffset: 0.005 * S, parent: recGroup
    });

    // Localized Tactical Power/Status Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-(L.recW * 0.5 + 0.008 * S), L.recY + 0.018 * S, L.recBackZ + 0.055 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.044 * S, 0.004 * S, 2, 2.5);
    corePivot.add(makeMesh('lmg_status_bezel', coreBezelGeo, matCore));
    coreBezelGeo.dispose();
    const coreCellGeo = makeFaceted(makeRoundedBox(0.010 * S, 0.018 * S, 0.028 * S, 0.003 * S, 1, 2.4));
    const coreCell = makeMesh('lmg_status_core', coreCellGeo, matGlow, false);
    coreCell.position.set(-0.006 * S, 0, 0);
    corePivot.add(coreCell);
    coreCellGeo.dispose();
    animGroup.add(recGroup);

    // 3. Prismatic Recoil Slide Pivot (-Z backward stroke ONLY)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.boltZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.072 * S, 0.005 * S, 2, 2.5), 0.15);
    const boltMesh = makeMesh('lmg_bolt_carrier', boltGeo, matSteel);
    boltMesh.position.set(-(L.recW * 0.42), -0.002 * S, 0);
    recoilPivot.add(boltMesh);
    boltGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.024 * S], [0.014 * S, 0.028 * S],
        [0.014 * S, 0.044 * S], [0.010 * S, 0.048 * S], [0, 0.048 * S]
    ], 12), 0.14);
    const chargeHandle = makeMesh('lmg_charging_handle', handleGeo, matSteel);
    chargeHandle.position.set(-(L.recW * 0.50), -0.002 * S, 0.016 * S);
    chargeHandle.rotation.z = Math.PI * 0.5;
    recoilPivot.add(chargeHandle);
    handleGeo.dispose();

    // 4. Heavy Buttstock (z < 0, rear counterweight)
    const stockGroup = markNamedPart(makeGroup('lmg_buttstock_group'));
    const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.recBackZ + 0.015 * S, L.recY + 0.036 * S],
        [L.recBackZ + 0.015 * S, L.recY - 0.028 * S],
        [L.stockBackZ + 0.030 * S, L.recY - 0.072 * S],
        [L.stockBackZ + 0.024 * S, L.recY + 0.034 * S],
        [L.recBackZ - 0.045 * S, L.recY + 0.042 * S]
    ], 0.056 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    stockGroup.add(makeMesh('lmg_buttstock_body', stockBodyGeo, matBody));
    stockBodyGeo.dispose();

    const cheekRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.028 * S, 0.135 * S, 0.010 * S, 2, 2.55), 0.10);
    const cheekRest = makeMesh('lmg_cheek_rest', cheekRestGeo, matGrip);
    cheekRest.position.set(0, L.recY + 0.038 * S, L.stockBackZ + 0.132 * S);
    stockGroup.add(cheekRest);
    cheekRestGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.126 * S, 0.034 * S, 0.010 * S, 2, 2.5), 0.08);
    const buttpad = makeMesh('lmg_recoil_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, L.recY - 0.018 * S, L.stockBackZ + 0.014 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const stockStrut = makeStrutBetween(
        'lmg_stock_lower_strut',
        [0, L.recY - 0.032 * S, L.recBackZ],
        [0, L.recY - 0.062 * S, L.stockBackZ + 0.024 * S],
        [0.012 * S, 0.011 * S],
        matSteel,
        { embed: 0.014 * S, radialSeg: 10 }
    );
    stockGroup.add(stockStrut);
    animGroup.add(stockGroup);

    // 5. Perforated Handguard, Vertical Foregrip & Carry Handle
    const hgGroup = markNamedPart(makeGroup('lmg_handguard_group'));
    const hgBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.014 * S, 2, 2.55), 0.14);
    const hgBody = makeMesh('lmg_handguard_shroud', hgBodyGeo, matBody);
    hgBody.position.set(0, L.barrelY - 0.008 * S, L.handguardMidZ);
    hgGroup.add(hgBody);
    hgBodyGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, 0.036 * S, L.handguardLen * 0.72, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' }), 0.12);
        const vent = makeMesh(`lmg_hg_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.handguardW * 0.5 + 0.004 * S), L.barrelY - 0.006 * S, L.handguardMidZ);
        hgGroup.add(vent);
        ventGeo.dispose();
    }

    // Chunky vertical foregrip (grip_offhand anchor)
    const foregripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S], [0.018 * S, 0.028 * S],
        [0.020 * S, 0.068 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]
    ], 14), 0.10);
    const foregrip = makeMesh('lmg_vertical_foregrip', foregripGeo, matGrip);
    foregrip.position.set(0, L.handguardBotY - 0.072 * S, L.foregripZ);
    hgGroup.add(foregrip);
    foregripGeo.dispose();

    // Quick-change carry handle mounted on forward receiver / rear handguard
    const carryArchGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0.026 * S, L.recTopY - 0.004 * S, L.recFrontZ - 0.028 * S],
        [0.038 * S, L.recTopY + 0.044 * S, L.recFrontZ + 0.010 * S],
        [0.038 * S, L.recTopY + 0.044 * S, L.recFrontZ + 0.082 * S],
        [0.026 * S, L.recTopY - 0.004 * S, L.recFrontZ + 0.095 * S]
    ], 0.0095 * S, 16, 10, { profile: 'round' }), 0.12);
    hgGroup.add(makeMesh('lmg_carry_handle_arm', carryArchGeo, matSteel));
    carryArchGeo.dispose();

    const carryGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.017 * S, 0.014 * S], [0.016 * S, 0.058 * S],
        [0.015 * S, 0.072 * S], [0, 0.072 * S]
    ], 12), 0.10);
    const carryGrip = makeMesh('lmg_carry_handle_grip', carryGripGeo, matGrip);
    carryGrip.position.set(0.038 * S, L.recTopY + 0.044 * S, L.recFrontZ + 0.010 * S);
    carryGrip.rotation.x = Math.PI * 0.5;
    hgGroup.add(carryGrip);
    carryGripGeo.dispose();
    animGroup.add(hgGroup);

    // 6. Heavy Fluted Barrel, Under-Barrel Gas System & Slotted Muzzle Brake (Zero +Z bore obstruction)
    const barrelGroup = markNamedPart(makeGroup('lmg_barrel_assembly'));
    const bLen = L.barrelLen;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.48, 0], [L.rBarrel * 1.48, bLen * 0.30],
        [L.rBarrel * 1.18, bLen * 0.34], [L.rBarrel * 1.18, bLen * 0.62],
        [L.rBarrel * 1.36, bLen * 0.65], [L.rBarrel * 1.36, bLen * 0.72],
        [L.rBarrel, bLen * 0.75], [L.rBarrel, bLen], [0, bLen]
    ], 16), 0.15);
    const barrelMesh = makeMesh('lmg_heavy_barrel', barrelGeo, matSteel);
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gasTubeLen = bLen * 0.66;
    const gasTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGasTube, 0], [L.rGasTube, gasTubeLen], [0, gasTubeLen]
    ], 12), 0.12);
    const gasTube = makeMesh('lmg_gas_tube', gasTubeGeo, matCore);
    gasTube.position.set(0, L.barrelY - 0.036 * S, L.barrelStartZ + 0.02 * S);
    gasTube.rotation.x = Math.PI * 0.5;
    barrelGroup.add(gasTube);
    gasTubeGeo.dispose();

    const gasBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.044 * S, 0.007 * S, 2, 2.5), 0.14);
    const gasBlock = makeMesh('lmg_gas_block', gasBlockGeo, matCore);
    gasBlock.position.set(0, L.barrelY - 0.016 * S, L.barrelStartZ + gasTubeLen + 0.008 * S);
    barrelGroup.add(gasBlock);
    gasBlockGeo.dispose();

    // Chunky slotted muzzle brake ending strictly at L.muzzleEndZ
    const mbLen = L.muzzleBrakeLen;
    const muzzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rMuzzle, mbLen * 0.18], [L.rMuzzle, mbLen * 0.42],
        [L.rMuzzle * 0.78, mbLen * 0.48], [L.rMuzzle * 0.78, mbLen * 0.62],
        [L.rMuzzle * 1.06, mbLen * 0.68], [L.rMuzzle * 1.06, mbLen * 0.94],
        [L.rBarrel * 0.92, mbLen], [0, mbLen]
    ], 16), 0.16);
    const muzzleMesh = makeMesh('lmg_muzzle_brake', muzzleGeo, matCore);
    muzzleMesh.position.set(0, L.barrelY, L.barrelTipZ - 0.006 * S);
    muzzleMesh.rotation.x = Math.PI * 0.5;
    barrelGroup.add(muzzleMesh);
    muzzleGeo.dispose();

    // Bore dark face cap at exact muzzle tip (no protrusion beyond muzzleEndZ)
    const boreCapGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.62, 0], [L.rBarrel * 0.62, 0.004 * S], [0, 0.004 * S]
    ], 12);
    const boreCap = makeMesh('lmg_muzzle_bore', boreCapGeo, matGrip);
    boreCap.position.set(0, L.barrelY, L.muzzleEndZ - 0.008 * S);
    boreCap.rotation.x = Math.PI * 0.5;
    barrelGroup.add(boreCap);
    boreCapGeo.dispose();
    animGroup.add(barrelGroup);

    // 7. Structure Knob 1: Ammo Feed System (box_belt | drum_mag | compact_mag)
    const ammoGroup = markNamedPart(makeGroup('lmg_ammo_feed_group'));
    if (ammoFeedStyle === 'box_belt') {
        const boxW = 0.118 * S;
        const boxH = 0.132 * S;
        const boxD = 0.104 * S;
        const boxY = L.recBotY - boxH * 0.48 + 0.012 * S;
        const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.014 * S, 2, 2.5), 0.12);
        const ammoBox = makeMesh('lmg_ammo_box', boxGeo, matCloth);
        ammoBox.position.set(0.012 * S, boxY, L.ammoZ);
        ammoGroup.add(ammoBox);
        boxGeo.dispose();

        const boxRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW * 1.05, 0.022 * S, boxD * 1.05, 0.006 * S, 2, 2.5), 0.14);
        const boxRim = makeMesh('lmg_ammo_box_collar', boxRimGeo, matCore);
        boxRim.position.set(0.012 * S, L.recBotY + 0.004 * S, L.ammoZ);
        ammoGroup.add(boxRim);
        boxRimGeo.dispose();

        // Asymmetric brass ammo belt arching from ammo box (+X) up into receiver feed tray
        const beltPts = [
            [0.056 * S, boxY + boxH * 0.34, L.ammoZ],
            [0.082 * S, L.recBotY + 0.024 * S, L.ammoZ],
            [0.078 * S, L.recY + 0.010 * S, L.ammoZ],
            [0.042 * S, L.recY + 0.022 * S, L.ammoZ]
        ];
        const beltLinkGeo = bakeConvexEdgeHighlight(makeTaperedTube(beltPts, 0.016 * S, 12, 8, {
            profile: 'strap', aspect: 0.28, widthHint: [0, 0, 1]
        }), 0.12);
        ammoGroup.add(makeMesh('lmg_ammo_belt_links', beltLinkGeo, matCore));
        beltLinkGeo.dispose();

        const roundGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0058 * S, 0], [0.0058 * S, 0.036 * S], [0.0042 * S, 0.044 * S],
            [0.0012 * S, 0.056 * S], [0, 0.058 * S]
        ], 8), 0.14);
        for (let i = 0; i < 6; i++) {
            const t = i / 5;
            const px = (0.060 + Math.sin(t * Math.PI) * 0.024 - t * 0.016) * S;
            const py = (boxY + boxH * 0.34) * (1 - t) + (L.recY + 0.018 * S) * t;
            const roundMesh = makeMesh(`lmg_brass_round_${i}`, roundGeo, matBrass);
            roundMesh.position.set(px, py, L.ammoZ - 0.028 * S);
            roundMesh.rotation.x = Math.PI * 0.5;
            ammoGroup.add(roundMesh);
        }
        roundGeo.dispose();
    } else if (ammoFeedStyle === 'drum_mag') {
        const drumD = 0.084 * S;
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rDrum * 0.92, 0], [L.rDrum, 0.012 * S], [L.rDrum, drumD - 0.012 * S],
            [L.rDrum * 0.92, drumD], [0, drumD]
        ], 20), 0.14);
        const drumMesh = makeMesh('lmg_drum_magazine', drumGeo, matCore);
        drumMesh.position.set(0, L.recBotY - L.rDrum * 0.72, L.ammoZ - drumD * 0.5);
        drumMesh.rotation.x = Math.PI * 0.5;
        ammoGroup.add(drumMesh);
        drumGeo.dispose();

        const drumHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rDrum * 0.44, 0], [L.rDrum * 0.44, drumD + 0.016 * S], [0, drumD + 0.016 * S]
        ], 14), 0.14);
        const drumHub = makeMesh('lmg_drum_hub', drumHubGeo, matSteel);
        drumHub.position.set(0, L.recBotY - L.rDrum * 0.72, L.ammoZ - drumD * 0.5 - 0.008 * S);
        drumHub.rotation.x = Math.PI * 0.5;
        ammoGroup.add(drumHub);
        drumHubGeo.dispose();

        const feedTowerGeo = makeRoundedBox(0.046 * S, 0.056 * S, 0.068 * S, 0.006 * S, 2, 2.5);
        const feedTower = makeMesh('lmg_drum_feed_tower', feedTowerGeo, matCore);
        feedTower.position.set(0, L.recBotY - 0.012 * S, L.ammoZ);
        ammoGroup.add(feedTower);
        feedTowerGeo.dispose();
    } else {
        const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.034 * S, 0.015 * S], [0.032 * S, 0.015 * S], [0.048 * S, -0.148 * S],
            [-0.018 * S, -0.158 * S]
        ], 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const compactMag = makeMesh('lmg_compact_magazine', magGeo, matGrip);
        compactMag.position.set(0, L.recBotY, L.ammoZ);
        ammoGroup.add(compactMag);
        magGeo.dispose();

        const magFloorGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.072 * S, 0.004 * S, 2, 2.5);
        const magFloor = makeMesh('lmg_compact_mag_floorplate', magFloorGeo, matCore);
        magFloor.position.set(0, L.recBotY - 0.154 * S, L.ammoZ + 0.014 * S);
        ammoGroup.add(magFloor);
        magFloorGeo.dispose();
    }
    animGroup.add(ammoGroup);

    // 8. Structure Knob 2: Deployable Bipod & Holographic Reflex Sight (or Backup Iron Sights)
    if (hasBipodAndOptic) {
        const opticGroup = markNamedPart(makeGroup('lmg_holo_optic'));
        const optBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.098 * S, 0.005 * S, 2, 2.5), 0.14);
        const optBase = makeMesh('lmg_optic_mount', optBaseGeo, matCore);
        optBase.position.set(0, L.railTopY + 0.010 * S, L.opticZ);
        opticGroup.add(optBase);
        optBaseGeo.dispose();

        const optHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.044 * S, 0], [0.046 * S, 0], [0.036 * S, 0.052 * S], [-0.034 * S, 0.052 * S],
            [-0.026 * S, 0.042 * S], [0.028 * S, 0.042 * S], [0.034 * S, 0.012 * S], [-0.034 * S, 0.012 * S]
        ], 0.054 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const optHood = makeMesh('lmg_optic_hood', optHoodGeo, matBody);
        optHood.position.set(0, L.railTopY + 0.016 * S, L.opticZ);
        opticGroup.add(optHood);
        optHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.4);
        const lensMesh = makeMesh('lmg_optic_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.railTopY + 0.042 * S, L.opticZ + 0.018 * S);
        opticGroup.add(lensMesh);
        lensGeo.dispose();

        const reticleGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const reticleMesh = makeMesh('lmg_optic_reticle', reticleGeo, matGlow, false);
        reticleMesh.position.set(0, L.railTopY + 0.042 * S, L.opticZ + 0.010 * S);
        opticGroup.add(reticleMesh);
        reticleGeo.dispose();
        animGroup.add(opticGroup);

        // Articulated Bipod Assembly
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.042 * S, 0.006 * S, 2, 2.5), 0.14);
        const bipodYoke = markNamedPart(makeMesh('lmg_bipod_yoke', yokeGeo, matCore));
        bipodYoke.position.set(0, L.handguardBotY - 0.008 * S, L.bipodZ);
        animGroup.add(bipodYoke);
        yokeGeo.dispose();

        const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, -L.bipodLen * 0.55],
            [0.007 * S, -L.bipodLen * 0.58], [0.007 * S, -L.bipodLen], [0, -L.bipodLen]
        ], 10), 0.14);
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.5), 0.10);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const legPivot = markNamedPart(mountPivotAtLocal(`bipod_${side}_pivot`, animGroup, [sgn * 0.024 * S, L.handguardBotY - 0.014 * S, L.bipodZ], {
                role: 'bipod_leg', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 10] }
            }));
            const legOff = makeOffsetGroup(legPivot, `bipod_${side}_offset`, { rot: [0.16, 0, sgn * 0.28], pos: [0, 0, 0] });
            legOff.add(makeMesh(`lmg_bipod_leg_${side}`, legGeo, matSteel));
            const foot = makeMesh(`lmg_bipod_foot_${side}`, footGeo, matGrip);
            foot.position.set(0, -L.bipodLen, 0.004 * S);
            legOff.add(foot);
        }
        legGeo.dispose();
        footGeo.dispose();
    } else {
        // Flip-up Iron Sights (strictly above barrel bore & behind muzzle)
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.026 * S, 0.005 * S, 2, 2.5), 0.14);
        const rearSight = markNamedPart(makeMesh('lmg_rear_iron_sight', rearSightGeo, matCore));
        rearSight.position.set(0, L.railTopY + 0.016 * S, L.recBackZ + 0.048 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();
    }

    // Front sight post on gas block (always behind muzzle, above bore)
    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [0.018 * S, 0], [0.010 * S, 0.044 * S], [-0.010 * S, 0.044 * S]
    ], 0.028 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const frontSight = markNamedPart(makeMesh('lmg_front_sight_post', frontSightGeo, matCore));
    frontSight.position.set(0, L.barrelY + 0.016 * S, L.barrelStartZ + gasTubeLen + 0.008 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    const frontDotGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
    const frontDot = makeMesh('lmg_front_night_dot', frontDotGeo, matGlow, false);
    frontDot.position.set(0, L.barrelY + 0.048 * S, L.barrelStartZ + gasTubeLen + 0.002 * S);
    animGroup.add(frontDot);
    frontDotGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleEndZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, L.opticZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_lmg_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}