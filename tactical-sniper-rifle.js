// Asset: tactical_sniper_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
// Features: prismatic_slide bolt, folding bipod pivots, core_pivot rangefinder cell, 512px tactical decal

export const meta = {
    id: 'tactical_sniper_rifle',
    name: 'Tactical Sniper Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'optics_ready', 'prismatic_bolt_action'],
    sceneTags: ['weapon', 'rifle', 'sniper', 'firearm', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.62, step: 0.04 },
        stockLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.34, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_kit', options: ['minimal', 'suppressor', 'bipod', 'full_kit'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Marksman', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, stockLength: 0.28, attachmentStyle: 'full_kit', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, stockLength: 0.20, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Anti-Materiel Longshot', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.62, stockLength: 0.34, attachmentStyle: 'full_kit', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectre Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, stockLength: 0.28, attachmentStyle: 'suppressor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Overwatch Field Rig', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.44, stockLength: 0.24, attachmentStyle: 'bipod', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'scifi_recon_helmet', 'tactical_sidearm_pistol', 'holo_target_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.62, 0.48);
    const stockLength = clamp(options.stockLength, 0.20, 0.34, 0.28);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'suppressor', 'bipod', 'full_kit'], 'full_kit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, stockLength, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { chassis: '#5A6658', steel: '#A8B4C2', dark: '#343B44', trim: '#8B95A2', rubber: '#262A30', glow: '#38BDF8', label: 'MK-II' },
        epic: { chassis: '#465064', steel: '#B4C0CE', dark: '#292E38', trim: '#C084FC', rubber: '#22252C', glow: '#A855F7', label: 'MK-IV' },
        legendary: { chassis: '#4B5748', steel: '#C2CDD8', dark: '#2E343D', trim: '#D4A24C', rubber: '#25292E', glow: '#00E5FF', label: 'MK-IX' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hasSuppressor = attachmentStyle === 'suppressor' || attachmentStyle === 'full_kit';
    const hasBipod = attachmentStyle === 'bipod' || attachmentStyle === 'full_kit';

    const recZ0 = -0.068 * S;
    const recZ1 = 0.248 * S;
    const handguardLen = barrelLength * 0.56 * S;
    const handguardZ1 = recZ1 + handguardLen;
    const barrelEndZ = recZ1 + barrelLength * S;
    const muzzleDevLen = (hasSuppressor ? 0.145 : 0.072) * S;

    const L = strictLayout({
        S,
        recZ0,
        recZ1,
        recLen: recZ1 - recZ0,
        recMidZ: (recZ0 + recZ1) * 0.5,
        recY: 0.104 * S,
        recW: 0.072 * S,
        recH: 0.084 * S,
        stockLen: stockLength * S,
        stockZ1: recZ0 + 0.016 * S,
        stockZ0: recZ0 + 0.016 * S - stockLength * S,
        handguardLen,
        handguardZ0: recZ1 - 0.014 * S,
        handguardZ1,
        handguardW: 0.062 * S,
        handguardH: 0.066 * S,
        barrelY: 0.126 * S,
        barrelLen: barrelLength * S,
        barrelEndZ,
        rBarrel: 0.0175 * S,
        muzzleDevLen,
        muzzleZ: barrelEndZ + muzzleDevLen,
        railTopY: 0.156 * S,
        scopeY: 0.208 * S,
        rScope: 0.021 * S,
        rSupp: 0.025 * S,
        rBolt: 0.013 * S,
        rBipod: 0.0085 * S,
        recoilStroke: 0.062 * S,
        offhandZ: recZ1 + handguardLen * 0.52,
        hasSuppressor,
        hasBipod
    });

    const matChassis = makeMat('mat_rifle_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_rifle_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_rifle_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matTrim = makeMat('mat_rifle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_rifle_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_rifle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_chassis) matByName.mat_rifle_chassis.color.set(p.chassis);
        if (matByName.mat_rifle_steel) matByName.mat_rifle_steel.color.set(p.steel);
        if (matByName.mat_rifle_trim) matByName.mat_rifle_trim.color.set(p.trim);
        if (matByName.mat_rifle_glow) {
            matByName.mat_rifle_glow.color.set(g);
            setDayEmissive(matByName.mat_rifle_glow, g, 0.32);
            setNightEmissive(matByName.mat_rifle_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered around [0, 0, 0]) & Trigger Assembly
    const gripProfileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.072 * S], [0.026 * S, 0.072 * S],
        [0.018 * S, -0.068 * S], [-0.036 * S, -0.068 * S],
        [-0.028 * S, -0.010 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripProfileGeo, matRubber));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripProfileGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.062 * S, 0.006 * S, 2, 2.4));
    const gripCap = makeMesh('rifle_grip_pommel', gripCapGeo, matTrim);
    gripCap.position.set(0, -0.068 * S, -0.010 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const trigGuardGeo = makeBeveledExtrude([
        [0.012 * S, 0.066 * S], [0.098 * S, 0.066 * S],
        [0.092 * S, 0.012 * S], [0.016 * S, 0.012 * S]
    ], 0.018 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[[0.026 * S, 0.056 * S], [0.084 * S, 0.056 * S], [0.080 * S, 0.024 * S], [0.028 * S, 0.024 * S]]]
    });
    const trigGuard = makeMesh('rifle_trigger_guard', trigGuardGeo, matDark);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.048 * S, 0.062 * S], [0.060 * S, 0.062 * S],
        [0.054 * S, 0.034 * S], [0.042 * S, 0.028 * S], [0.044 * S, 0.046 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    animGroup.add(makeMesh('rifle_trigger', triggerGeo, matTrim));
    triggerGeo.dispose();

    // 2. Lower & Upper Receiver (5-layer hard-surface massing)
    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, L.recH * 0.56, L.recLen * 0.96, 0.010 * S, 2, 2.55), 0.12);
    const lowerRec = markNamedPart(makeMesh('rifle_lower_receiver', lowerRecGeo, matDark));
    lowerRec.position.set(0, L.recY - 0.022 * S, L.recMidZ);
    animGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.62, L.recLen, 0.012 * S, 2, 2.55, 0.92), 0.14);
    const upperRec = markNamedPart(makeMesh('rifle_upper_receiver', upperRecGeo, matChassis));
    upperRec.position.set(0, L.recY + 0.020 * S, L.recMidZ);
    animGroup.add(upperRec);
    upperRecGeo.dispose();

    const ejectPortGeo = makeRecessedPanel(0.012 * S, 0.030 * S, 0.092 * S, 0.005 * S, 0.006 * S, 0.002 * S, { face: '-x' });
    const ejectPort = makeMesh('rifle_ejection_port', ejectPortGeo, matDark);
    ejectPort.position.set(-L.recW * 0.50 - 0.001 * S, L.recY + 0.022 * S, L.recMidZ + 0.018 * S);
    animGroup.add(ejectPort);
    ejectPortGeo.dispose();

    // Tactical receiver decal on unobstructed +X side
    const stencilMat = makeCanvasDecal('mat_rifle_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText(`${pal.label} .338`, 28, 72, w - 56);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 5; i++) {
            ctx2d.fillRect(28 + i * 38, 92, 28, 20);
        }
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('rifle_receiver_stencil', upperRec, stencilMat, [0.115 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.010 * S, 0], parent: animGroup
    });

    // 3. Prismatic Bolt / Recoil Slide (strictly slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.recY + 0.022 * S, L.recMidZ + 0.012 * S], {
        role: 'bolt_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const boltBodyGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rBolt, -0.054 * S], [L.rBolt, 0.052 * S], [L.rBolt * 0.85, 0.056 * S], [0, 0.056 * S]
    ], 12);
    boltBodyGeo.rotateX(Math.PI * 0.5);
    const boltBody = makeMesh('rifle_bolt_body', boltBodyGeo, matSteel);
    recoilPivot.add(boltBody);
    boltBodyGeo.dispose();

    const boltStemGeo = makeTaperedTube([
        [-L.recW * 0.35, 0, -0.034 * S],
        [-L.recW * 0.58, -0.008 * S, -0.044 * S],
        [-L.recW * 0.82, -0.026 * S, -0.052 * S]
    ], [0.008 * S, 0.007 * S, 0.009 * S], 10, 8);
    recoilPivot.add(makeMesh('rifle_bolt_arm', boltStemGeo, matSteel));
    boltStemGeo.dispose();

    const boltKnobGeo = makeLatheProfile([
        [0, -0.016 * S], [0.014 * S, -0.010 * S], [0.017 * S, 0], [0.014 * S, 0.012 * S], [0, 0.016 * S]
    ], 12);
    const boltKnob = makeMesh('rifle_bolt_knob', boltKnobGeo, matTrim);
    boltKnob.position.set(-L.recW * 0.84, -0.028 * S, -0.054 * S);
    recoilPivot.add(boltKnob);
    boltKnobGeo.dispose();

    // 4. Energy Rangefinder / Charge Core under core_pivot (localized night focal glow)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.recW * 0.50 + 0.006 * S, L.recY + 0.022 * S, L.recZ1 - 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreHousingGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const coreHousing = makeMesh('rifle_core_cage', coreHousingGeo, matDark);
    coreHousing.position.set(L.recW * 0.50 - 0.004 * S, L.recY + 0.022 * S, L.recZ1 - 0.048 * S);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    corePivot.add(makeMesh('rifle_core_cell', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // 5. Heavy Box Magazine Assembly
    const magZ = 0.148 * S;
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.098 * S, 0.008 * S, 2, 2.4));
    const magWell = makeMesh('rifle_magwell', magWellGeo, matChassis);
    magWell.position.set(0, 0.068 * S, magZ);
    animGroup.add(magWell);
    magWellGeo.dispose();

    const magBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.118 * S, 0.082 * S, 0.007 * S, 2, 2.4, 0.94), 0.10);
    const magBody = markNamedPart(makeMesh('rifle_magazine', magBodyGeo, matDark));
    magBody.position.set(0, 0.002 * S, magZ + 0.004 * S);
    magBody.rotation.x = 0.08;
    animGroup.add(magBody);
    magBodyGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.092 * S, 0.006 * S, 2, 2.35));
    const magBase = makeMesh('rifle_mag_baseplate', magBaseGeo, matRubber);
    magBase.position.set(0, -0.056 * S, magZ + 0.009 * S);
    magBase.rotation.x = 0.08;
    animGroup.add(magBase);
    magBaseGeo.dispose();

    // 6. Sculpted Skeletonized Sniper Buttstock (strictly z < 0)
    const stockFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockZ1, 0.142 * S], [L.stockZ0, 0.142 * S],
        [L.stockZ0, 0.008 * S], [L.stockZ0 + 0.042 * S, 0.008 * S],
        [L.stockZ1 - 0.010 * S, 0.072 * S], [L.stockZ1, 0.072 * S]
    ], 0.046 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
        holes: [[
            [L.stockZ1 - 0.042 * S, 0.112 * S], [L.stockZ0 + 0.042 * S, 0.112 * S],
            [L.stockZ0 + 0.042 * S, 0.044 * S], [L.stockZ1 - 0.042 * S, 0.088 * S]
        ]]
    }), 0.12);
    const stockFrame = markNamedPart(makeMesh('rifle_buttstock', stockFrameGeo, matChassis));
    animGroup.add(stockFrame);
    stockFrameGeo.dispose();

    const cheekRiserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, L.stockLen * 0.56, 0.010 * S, 2, 2.4));
    const cheekRiser = markNamedPart(makeMesh('rifle_cheek_riser', cheekRiserGeo, matRubber));
    cheekRiser.position.set(0, 0.152 * S, (L.stockZ0 + L.stockZ1) * 0.5);
    animGroup.add(cheekRiser);
    cheekRiserGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.144 * S, 0.026 * S, 0.009 * S, 2, 2.35));
    const buttpad = markNamedPart(makeMesh('rifle_buttpad', buttpadGeo, matRubber));
    buttpad.position.set(0, 0.076 * S, L.stockZ0 - 0.006 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const monoGeo = makeLatheProfile([
        [0, -0.036 * S], [0.013 * S, -0.032 * S], [0.010 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const monopod = makeMesh('rifle_stock_monopod', monoGeo, matSteel);
    monopod.position.set(0, 0.002 * S, L.stockZ0 + 0.034 * S);
    animGroup.add(monopod);
    monoGeo.dispose();

    // 7. Chunky Ventilated Handguard & Top Picatinny Rail
    const hgMidZ = (L.handguardZ0 + L.handguardZ1) * 0.5;
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen + 0.014 * S, 0.012 * S, 2, 2.55), 0.14);
    const handguard = markNamedPart(makeMesh('rifle_handguard', hgGeo, matChassis));
    handguard.position.set(0, L.barrelY - 0.008 * S, hgMidZ);
    animGroup.add(handguard);
    hgGeo.dispose();

    const ventGeoL = makeRecessedPanel(0.010 * S, 0.024 * S, L.handguardLen * 0.72, 0.005 * S, 0.005 * S, 0.002 * S, { face: '+x' });
    const ventL = makeMesh('rifle_hg_vent_l', ventGeoL, matDark);
    ventL.position.set(L.handguardW * 0.50 + 0.001 * S, L.barrelY - 0.006 * S, hgMidZ);
    animGroup.add(ventL);
    ventGeoL.dispose();

    const ventGeoR = makeRecessedPanel(0.010 * S, 0.024 * S, L.handguardLen * 0.72, 0.005 * S, 0.005 * S, 0.002 * S, { face: '-x' });
    const ventR = makeMesh('rifle_hg_vent_r', ventGeoR, matDark);
    ventR.position.set(-L.handguardW * 0.50 - 0.001 * S, L.barrelY - 0.006 * S, hgMidZ);
    animGroup.add(ventR);
    ventGeoR.dispose();

    const railLen = L.handguardZ1 - (L.recZ0 + 0.02 * S);
    const railMidZ = (L.handguardZ1 + L.recZ0 + 0.02 * S) * 0.5;
    const railSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, railLen, 0.003 * S, 2, 2.4));
    const railSpine = markNamedPart(makeMesh('rifle_top_rail', railSpineGeo, matDark));
    railSpine.position.set(0, L.railTopY - 0.006 * S, railMidZ);
    animGroup.add(railSpine);
    railSpineGeo.dispose();

    const lugGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.3);
    const lugCount = Math.max(6, Math.floor(railLen / (0.042 * S)));
    for (let i = 0; i < lugCount; i++) {
        const tz = (L.recZ0 + 0.042 * S) + (i + 0.5) * ((railLen - 0.044 * S) / lugCount);
        const lug = makeMesh(`rifle_rail_lug_${i}`, lugGeo, matTrim);
        lug.position.set(0, L.railTopY + 0.002 * S, tz);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 8. Heavy Fluted Sniper Barrel & Gas Block
    const barrelGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rBarrel * 1.38, -0.018 * S],
        [L.rBarrel * 1.32, L.handguardLen * 0.45],
        [L.rBarrel * 1.12, L.handguardLen * 0.92],
        [L.rBarrel * 1.04, L.barrelLen * 0.72],
        [L.rBarrel, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('rifle_barrel', barrelGeo, matSteel));
    barrelMesh.position.set(0, L.barrelY, L.recZ1);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    const gasBlock = makeMesh('rifle_gas_block', collarGeo, matTrim);
    gasBlock.position.set(0, L.barrelY - 0.004 * S, L.handguardZ1 - 0.008 * S);
    animGroup.add(gasBlock);
    collarGeo.dispose();

    // 9. Muzzle Device (Suppressor vs Tactical Muzzle Brake, zero bore obstruction)
    if (L.hasSuppressor) {
        const suppGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rBarrel * 1.25, -0.010 * S],
            [L.rSupp, 0.012 * S],
            [L.rSupp * 1.06, 0.028 * S],
            [L.rSupp, 0.038 * S],
            [L.rSupp, L.muzzleDevLen - 0.024 * S],
            [L.rSupp * 1.06, L.muzzleDevLen - 0.014 * S],
            [L.rSupp * 0.88, L.muzzleDevLen],
            [0, L.muzzleDevLen]
        ], 16);
        suppGeo.rotateX(Math.PI * 0.5);
        const suppressor = markNamedPart(makeMesh('rifle_suppressor', suppGeo, matDark));
        suppressor.position.set(0, L.barrelY, L.barrelEndZ);
        animGroup.add(suppressor);
        suppGeo.dispose();
    } else {
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.040 * S, L.muzzleDevLen + 0.012 * S, 0.008 * S, 2, 2.5), 0.14);
        const brake = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matDark));
        brake.position.set(0, L.barrelY, L.barrelEndZ + L.muzzleDevLen * 0.5 - 0.006 * S);
        animGroup.add(brake);
        brakeGeo.dispose();

        for (const sx of [-1, 1]) {
            const bPortGeo = makeRecessedPanel(0.008 * S, 0.020 * S, L.muzzleDevLen * 0.64, 0.004 * S, 0.005 * S, 0.0015 * S, { face: sx > 0 ? '+x' : '-x' });
            const bPort = makeMesh(`rifle_brake_port_${sx > 0 ? 'l' : 'r'}`, bPortGeo, matTrim);
            bPort.position.set(sx * (0.026 * S), L.barrelY, L.barrelEndZ + L.muzzleDevLen * 0.52);
            animGroup.add(bPort);
            bPortGeo.dispose();
        }
    }

    // 10. High-Power Sniper Scope, Dual Mount Rings & Glowing Reticle
    const scopeMidZ = L.recMidZ + 0.042 * S;
    const scopeBodyGeo = makeLatheProfile([
        [0, -0.145 * S],
        [L.rScope * 1.38, -0.145 * S],
        [L.rScope * 1.44, -0.115 * S],
        [L.rScope * 1.18, -0.088 * S],
        [L.rScope, -0.072 * S],
        [L.rScope, 0.052 * S],
        [L.rScope * 1.25, 0.082 * S],
        [L.rScope * 1.68, 0.122 * S],
        [L.rScope * 1.72, 0.165 * S],
        [L.rScope * 1.56, 0.168 * S],
        [0, 0.150 * S]
    ], 18);
    scopeBodyGeo.rotateX(Math.PI * 0.5);
    const scopeBody = markNamedPart(makeMesh('rifle_sniper_scope', scopeBodyGeo, matDark));
    scopeBody.position.set(0, L.scopeY, scopeMidZ);
    animGroup.add(scopeBody);
    scopeBodyGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.064 * S, 0.026 * S, 0.008 * S, 2, 2.45));
    for (const [idx, rz] of [scopeMidZ - 0.050 * S, scopeMidZ + 0.036 * S].entries()) {
        const ring = makeMesh(`rifle_scope_mount_${idx}`, ringGeo, matTrim);
        ring.position.set(0, L.railTopY + 0.028 * S, rz);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    const turretGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.022 * S], [0.013 * S, 0.025 * S], [0, 0.025 * S]
    ], 12);
    const elevTurret = makeMesh('rifle_scope_turret_top', turretGeo, matTrim);
    elevTurret.position.set(0, L.scopeY + L.rScope * 0.85, scopeMidZ - 0.008 * S);
    animGroup.add(elevTurret);

    const windTurret = makeMesh('rifle_scope_turret_side', turretGeo, matTrim);
    windTurret.position.set(-L.rScope * 0.85, L.scopeY, scopeMidZ - 0.008 * S);
    windTurret.rotation.z = Math.PI * 0.5;
    animGroup.add(windTurret);
    turretGeo.dispose();

    const frontLensGeo = new THREE.SphereGeometry(L.rScope * 1.48, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.35);
    frontLensGeo.rotateX(Math.PI * 0.5);
    const frontLens = makeMesh('rifle_scope_lens_front', frontLensGeo, matGlass, false);
    frontLens.position.set(0, L.scopeY, scopeMidZ + 0.144 * S);
    animGroup.add(frontLens);
    frontLensGeo.dispose();

    const rearLensGeo = new THREE.SphereGeometry(L.rScope * 1.24, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.35);
    rearLensGeo.rotateX(-Math.PI * 0.5);
    const rearLens = makeMesh('rifle_scope_lens_rear', rearLensGeo, matGlass, false);
    rearLens.position.set(0, L.scopeY, scopeMidZ - 0.128 * S);
    animGroup.add(rearLens);
    rearLensGeo.dispose();

    const reticleRingGeo = new THREE.TorusGeometry(L.rScope * 1.15, 0.003 * S, 6, 16);
    const reticleRing = makeMesh('rifle_scope_reticle_ring', reticleRingGeo, matGlow, false);
    reticleRing.position.set(0, L.scopeY, scopeMidZ + 0.158 * S);
    animGroup.add(reticleRing);
    reticleRingGeo.dispose();

    // 11. Articulated Folding Bipod (optional structure knob)
    if (L.hasBipod) {
        const bipodZ = L.handguardZ1 - 0.036 * S;
        const bipodY = L.barrelY - 0.044 * S;
        const bpMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.042 * S, 0.006 * S, 2, 2.4));
        const bpMount = markNamedPart(makeMesh('rifle_bipod_mount', bpMountGeo, matDark));
        bpMount.position.set(0, bipodY, bipodZ);
        animGroup.add(bpMount);
        bpMountGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.3));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bpPivot = markNamedPart(mountPivotAtLocal(`bipod_${side}_pivot`, animGroup, [sgn * 0.022 * S, bipodY - 0.008 * S, bipodZ], {
                role: 'bipod_leg', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 10] }
            }));
            const bpOffset = makeOffsetGroup(bpPivot, `bipod_${side}_offset`, { rot: [-0.14, 0, sgn * 0.28] });
            const legLen = 0.165 * S;
            makeStrutBetween(`rifle_bipod_leg_${side}`, [0, 0.006 * S, 0], [0, -legLen, 0], [L.rBipod * 1.15, L.rBipod * 0.85], matSteel, {
                embed: 0.006 * S, radialSeg: 10, parent: bpOffset
            });
            const foot = makeMesh(`rifle_bipod_foot_${side}`, footGeo, matRubber);
            foot.position.set(0, -legLen, 0);
            bpOffset.add(foot);
        }
        footGeo.dispose();
    }

    // 12. Hardware Interface Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.046 * S, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.006 * S, L.recMidZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_rifle_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}