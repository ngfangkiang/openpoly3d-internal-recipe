// Asset: silenced_carbine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'silenced_carbine',
    name: 'Silenced Tactical Carbine',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'optic_rail'],
    sceneTags: ['weapon', 'carbine', 'rifle', 'silenced', 'tactical', 'scifi_trooper', 'stealth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.48, step: 0.04 },
        stockLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasHoloOptic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Carbine', values: { rarity: 'epic', accentColor: '', barrelLength: 0.36, stockLength: 0.22, hasHoloOptic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB PDW Compact', values: { rarity: 'rare', accentColor: '', barrelLength: 0.24, stockLength: 0.16, hasHoloOptic: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long Recon Carbine', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, stockLength: 0.30, hasHoloOptic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Subsonic', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.38, stockLength: 0.22, hasHoloOptic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron-Sight Marksman', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.32, stockLength: 0.28, hasHoloOptic: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_holo_sight', 'cyber_recon_trooper', 'subsonic_ammo_crate', 'tactical_frag_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeCogPoints,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.48, 0.36);
    const stockLength = clamp(options.stockLength, 0.16, 0.30, 0.22);
    const hasHoloOptic = options.hasHoloOptic !== undefined ? Boolean(options.hasHoloOptic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, stockLength, hasHoloOptic, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#49525E', metal: '#98A4B3', dark: '#2A3038', grip: '#22262D', glow: '#38BDF8', stripe: '#CBD5E1' },
        epic: { body: '#363D47', metal: '#7E8A9A', dark: '#232730', grip: '#1E2229', glow: '#00E5FF', stripe: '#38BDF8' },
        legendary: { body: '#464C3F', metal: '#C8A052', dark: '#262A2D', grip: '#25221E', glow: '#FF9E2C', stripe: '#F2C14E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recRearZ = -0.055 * S;
    const recFrontZ = 0.185 * S;
    const recLen = recFrontZ - recRearZ;
    const recMidZ = (recRearZ + recFrontZ) * 0.5;
    const handguardLen = barrelLength * 0.48 * S;
    const handguardStartZ = recFrontZ - 0.012 * S;
    const handguardEndZ = handguardStartZ + handguardLen;
    const suppressorStartZ = handguardEndZ - 0.026 * S;
    const suppressorLen = barrelLength * 0.58 * S;
    const suppressorEndZ = suppressorStartZ + suppressorLen;
    const boreY = 0.146 * S;
    const upperH = 0.064 * S;

    const L = strictLayout({
        S,
        boreY,
        recRearZ,
        recFrontZ,
        recLen,
        recMidZ,
        upperW: 0.068 * S,
        upperH,
        lowerW: 0.058 * S,
        lowerH: 0.054 * S,
        lowerY: boreY - 0.048 * S,
        topRailY: boreY + upperH * 0.5 + 0.008 * S,
        handguardLen,
        handguardStartZ,
        handguardEndZ,
        handguardW: 0.062 * S,
        handguardH: 0.066 * S,
        handguardY: boreY - 0.004 * S,
        foregripZ: handguardStartZ + handguardLen * 0.52,
        suppressorStartZ,
        suppressorLen,
        suppressorEndZ,
        rSuppressor: 0.026 * S,
        stockLen: stockLength * S,
        stockEndZ: recRearZ - stockLength * S,
        recoilStroke: 0.052 * S,
        hasHoloOptic
    });

    const matBody = makeMat('mat_carbine_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_carbine_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_carbine_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_carbine_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_carbine_glass', 'glass_clear', {
        color: '#7DD3FC', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_carbine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carbine_body) matByName.mat_carbine_body.color.set(p.body);
        if (matByName.mat_carbine_metal) matByName.mat_carbine_metal.color.set(p.metal);
        if (matByName.mat_carbine_dark) matByName.mat_carbine_dark.color.set(p.dark);
        if (matByName.mat_carbine_grip) matByName.mat_carbine_grip.color.set(p.grip);
        if (matByName.mat_carbine_glow) {
            matByName.mat_carbine_glow.color.set(g);
            setDayEmissive(matByName.mat_carbine_glow, g, 0.35);
            setNightEmissive(matByName.mat_carbine_glow, g, 1.55);
        }
    });

    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.recLen, 0.012 * S, 2, 2.55), 0.12);
    const upperMesh = markNamedPart(makeMesh('carbine_upper_receiver', upperGeo, matMetal));
    upperMesh.position.set(0, L.boreY, L.recMidZ);
    animGroup.add(upperMesh);
    upperGeo.dispose();

    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.recLen * 0.88, 0.011 * S, 2, 2.5), 0.10);
    const lowerMesh = markNamedPart(makeMesh('carbine_lower_receiver', lowerGeo, matBody));
    lowerMesh.position.set(0, L.lowerY, L.recMidZ + 0.008 * S);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const ejectGeo = makeRecessedPanel(0.014 * S, 0.028 * S, 0.072 * S, 0.006 * S, 0.009 * S, 0.002 * S, { upAxis: '-x' });
    const ejectMesh = makeMesh('carbine_ejection_port', ejectGeo, matDark);
    ejectMesh.position.set(-L.upperW * 0.5 - 0.002 * S, L.boreY + 0.004 * S, L.recMidZ + 0.012 * S);
    animGroup.add(ejectMesh);
    ejectGeo.dispose();

    const deflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.020 * S, 0.004 * S, 2, 2.4), 0.10);
    const deflector = makeMesh('carbine_brass_deflector', deflectorGeo, matBody);
    deflector.position.set(-L.upperW * 0.5 - 0.006 * S, L.boreY + 0.004 * S, L.recMidZ - 0.032 * S);
    animGroup.add(deflector);
    deflectorGeo.dispose();

    const selectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.026 * S, 0.003 * S, 2, 2.4), 0.10);
    for (const sx of [-1, 1]) {
        const sel = makeMesh(`carbine_selector_${sx > 0 ? 'l' : 'r'}`, selectorGeo, matDark);
        sel.position.set(sx * (L.lowerW * 0.5 + 0.003 * S), L.lowerY - 0.004 * S, L.recRearZ + 0.052 * S);
        sel.rotation.x = 0.28;
        animGroup.add(sel);
    }
    selectorGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY, L.recMidZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.058 * S, 0.004 * S, 2, 2.4), 0.14);
    const boltMesh = makeMesh('carbine_bolt_carrier', boltGeo, matMetal);
    boltMesh.position.set(-L.upperW * 0.5 + 0.003 * S, 0.004 * S, 0.012 * S);
    recoilPivot.add(boltMesh);
    boltGeo.dispose();

    const chargeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.009 * S], [0.014 * S, -0.009 * S],
        [0.018 * S, 0.009 * S], [-0.010 * S, 0.009 * S]
    ], 0.096 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const chargeMesh = markNamedPart(makeMesh('carbine_charging_handle', chargeGeo, matDark));
    chargeMesh.position.set(0, 0.016 * S, -L.recLen * 0.42);
    recoilPivot.add(chargeMesh);
    chargeGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.068 * S], [0.008 * S, -0.058 * S],
        [0.032 * S, 0.022 * S], [0.034 * S, 0.084 * S],
        [-0.026 * S, 0.084 * S], [-0.028 * S, 0.026 * S]
    ], 0.040 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.08);
    const gripMesh = markNamedPart(makeMesh('carbine_pistol_grip', gripGeo, matGrip));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, 0.060 * S, 0.005 * S, 2, 2.4), 0.10);
    const gripCap = makeMesh('carbine_grip_basecap', gripCapGeo, matDark);
    gripCap.position.set(0, -0.066 * S, -0.018 * S);
    gripCap.rotation.x = -0.18;
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.004 * S, 0.034 * S], [0.078 * S, 0.036 * S],
        [0.082 * S, 0.076 * S], [0.068 * S, 0.076 * S],
        [0.064 * S, 0.048 * S], [0.016 * S, 0.046 * S],
        [0.012 * S, 0.076 * S], [0.000 * S, 0.076 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    const guardMesh = makeMesh('carbine_trigger_guard', guardGeo, matDark);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.028 * S, 0.052 * S], [0.038 * S, 0.050 * S],
        [0.044 * S, 0.078 * S], [0.032 * S, 0.078 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(makeMesh('carbine_trigger', triggerGeo, matMetal));
    triggerGeo.dispose();

    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW + 0.012 * S, 0.044 * S, 0.078 * S, 0.009 * S, 2, 2.5), 0.10);
    const magwell = markNamedPart(makeMesh('carbine_magwell', magwellGeo, matBody));
    magwell.position.set(0, L.lowerY - 0.024 * S, L.recMidZ + 0.052 * S);
    animGroup.add(magwell);
    magwellGeo.dispose();

    const magZ = L.recMidZ + 0.052 * S;
    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [magZ - 0.026 * S, 0.076 * S], [magZ + 0.028 * S, 0.076 * S],
        [magZ + 0.046 * S, -0.022 * S], [magZ + 0.068 * S, -0.098 * S],
        [magZ + 0.014 * S, -0.108 * S], [magZ - 0.006 * S, -0.028 * S]
    ], 0.038 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const magMesh = markNamedPart(makeMesh('carbine_magazine', magGeo, matDark));
    animGroup.add(magMesh);
    magGeo.dispose();

    const magPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.064 * S, 0.006 * S, 2, 2.4), 0.08);
    const magPad = makeMesh('carbine_mag_bumper', magPadGeo, matGrip);
    magPad.position.set(0, -0.104 * S, magZ + 0.042 * S);
    magPad.rotation.x = 0.24;
    animGroup.add(magPad);
    magPadGeo.dispose();

    const bufPts = [
        [0, 0], [0.022 * S, 0], [0.022 * S, L.stockLen + 0.018 * S], [0, L.stockLen + 0.018 * S]
    ];
    const bufGeo = bakeConvexEdgeHighlight(makeLatheProfile(bufPts, 14), 0.10);
    const bufMesh = makeMesh('carbine_buffer_tube', bufGeo, matMetal);
    bufMesh.rotation.x = -Math.PI * 0.5;
    bufMesh.position.set(0, L.boreY + 0.002 * S, L.recRearZ + 0.016 * S);
    animGroup.add(bufMesh);
    bufGeo.dispose();

    const stockStrut = makeStrutBetween(
        'carbine_stock_strut',
        [0, L.lowerY - 0.004 * S, L.recRearZ + 0.012 * S],
        [0, 0.056 * S, L.stockEndZ + 0.024 * S],
        [0.010 * S, 0.009 * S], matDark, { embed: 0.014 * S, parent: animGroup }
    );
    markNamedPart(stockStrut);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, L.stockLen * 0.62, 0.012 * S, 2, 2.55), 0.10);
    const cheekMesh = markNamedPart(makeMesh('carbine_cheek_rest', cheekGeo, matBody));
    cheekMesh.position.set(0, L.boreY + 0.010 * S, L.stockEndZ + L.stockLen * 0.34);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockEndZ - 0.018 * S, 0.032 * S], [L.stockEndZ + 0.038 * S, 0.038 * S],
        [L.stockEndZ + 0.052 * S, 0.168 * S], [L.stockEndZ - 0.014 * S, 0.172 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const buttMesh = markNamedPart(makeMesh('carbine_buttstock_frame', buttGeo, matBody));
    animGroup.add(buttMesh);
    buttGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.146 * S, 0.024 * S, 0.007 * S, 2, 2.45), 0.08);
    const padMesh = makeMesh('carbine_buttpad', padGeo, matGrip);
    padMesh.position.set(0, 0.102 * S, L.stockEndZ - 0.020 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.012 * S, 2, 2.55), 0.12);
    const hgMesh = markNamedPart(makeMesh('carbine_handguard', hgGeo, matBody));
    hgMesh.position.set(0, L.handguardY, L.handguardStartZ + L.handguardLen * 0.5);
    animGroup.add(hgMesh);
    hgGeo.dispose();

    const ventGeo = makeRecessedPanel(0.012 * S, 0.030 * S, L.handguardLen * 0.68, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '+x' });
    const ventL = makeMesh('carbine_handguard_vent_l', ventGeo, matDark);
    ventL.position.set(L.handguardW * 0.5 + 0.001 * S, L.handguardY, L.handguardStartZ + L.handguardLen * 0.5);
    animGroup.add(ventL);
    ventGeo.dispose();

    const ventGeoR = makeRecessedPanel(0.012 * S, 0.030 * S, L.handguardLen * 0.68, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '-x' });
    const ventR = makeMesh('carbine_handguard_vent_r', ventGeoR, matDark);
    ventR.position.set(-L.handguardW * 0.5 - 0.001 * S, L.handguardY, L.handguardStartZ + L.handguardLen * 0.5);
    animGroup.add(ventR);
    ventGeoR.dispose();

    const railLen = L.handguardEndZ - L.recRearZ - 0.016 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, railLen, 0.003 * S, 2, 2.4), 0.12);
    const railMesh = markNamedPart(makeMesh('carbine_top_rail', railGeo, matDark));
    railMesh.position.set(0, L.topRailY, L.recRearZ + 0.008 * S + railLen * 0.5);
    animGroup.add(railMesh);
    railGeo.dispose();

    const lugGeo = makeRoundedBox(0.034 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    const lugCount = Math.max(6, Math.floor(railLen / (0.036 * S)));
    for (let i = 0; i < lugCount; i++) {
        const t = (i + 0.5) / lugCount;
        const lug = makeMesh(`carbine_rail_lug_${i}`, lugGeo, matMetal);
        lug.position.set(0, L.topRailY + 0.006 * S, L.recRearZ + 0.012 * S + t * (railLen - 0.008 * S));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const fgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.foregripZ - 0.022 * S, L.handguardY - L.handguardH * 0.5 + 0.010 * S],
        [L.foregripZ + 0.032 * S, L.handguardY - L.handguardH * 0.5 + 0.010 * S],
        [L.foregripZ + 0.016 * S, L.handguardY - L.handguardH * 0.5 - 0.054 * S],
        [L.foregripZ - 0.028 * S, L.handguardY - L.handguardH * 0.5 - 0.048 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.08);
    const fgMesh = markNamedPart(makeMesh('carbine_foregrip', fgGeo, matGrip));
    animGroup.add(fgMesh);
    fgGeo.dispose();

    const peqGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.072 * S, 0.006 * S, 2, 2.45), 0.10);
    const peqMesh = markNamedPart(makeMesh('carbine_laser_module', peqGeo, matDark));
    peqMesh.position.set(L.handguardW * 0.5 + 0.010 * S, L.handguardY + 0.006 * S, L.handguardEndZ - 0.048 * S);
    animGroup.add(peqMesh);
    peqGeo.dispose();

    const diodeGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 10);
    const diodeMesh = makeMesh('carbine_laser_diode', diodeGeo, matGlow, false);
    diodeMesh.rotation.x = Math.PI * 0.5;
    diodeMesh.position.set(L.handguardW * 0.5 + 0.012 * S, L.handguardY + 0.008 * S, L.handguardEndZ - 0.011 * S);
    animGroup.add(diodeMesh);
    diodeGeo.dispose();

    const rSup = L.rSuppressor;
    const sLen = L.suppressorLen;
    const supPts = [
        [0, 0],
        [rSup * 0.84, 0],
        [rSup * 0.84, sLen * 0.14],
        [rSup * 1.12, sLen * 0.18],
        [rSup * 1.12, sLen * 0.25],
        [rSup, sLen * 0.28],
        [rSup, sLen * 0.42],
        [rSup * 0.90, sLen * 0.44],
        [rSup * 0.90, sLen * 0.49],
        [rSup, sLen * 0.51],
        [rSup, sLen * 0.67],
        [rSup * 0.90, sLen * 0.69],
        [rSup * 0.90, sLen * 0.74],
        [rSup, sLen * 0.76],
        [rSup, sLen * 0.92],
        [rSup * 0.80, sLen],
        [rSup * 0.42, sLen],
        [rSup * 0.38, sLen - 0.010 * S],
        [0, sLen - 0.010 * S]
    ];
    const supGeo = bakeConvexEdgeHighlight(makeLatheProfile(supPts, 18), 0.12);
    const supMesh = markNamedPart(makeMesh('carbine_suppressor', supGeo, matDark));
    supMesh.rotation.x = Math.PI * 0.5;
    supMesh.position.set(0, L.boreY, L.suppressorStartZ);
    animGroup.add(supMesh);
    supGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, rSup * 1.24, rSup * 1.06, 0.5),
        0.022 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }
    ), 0.14);
    const collarMesh = markNamedPart(makeMesh('carbine_qd_collar', collarGeo, matMetal));
    collarMesh.position.set(0, L.boreY, L.handguardEndZ + 0.014 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0.012 * S, 0], [0.008 * S, 0.026 * S], [-0.008 * S, 0.026 * S]
    ], 0.024 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    const dotGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
    for (const [tag, zPos] of [['rear', L.recRearZ + 0.024 * S], ['front', L.handguardEndZ - 0.020 * S]]) {
        const st = makeMesh(`carbine_iron_sight_${tag}`, sightGeo, matDark);
        st.position.set(0, L.topRailY + 0.004 * S, zPos);
        animGroup.add(st);
        const dot = makeMesh(`carbine_tritium_dot_${tag}`, dotGeo, matGlow, false);
        dot.position.set(0, L.topRailY + 0.024 * S, zPos - 0.007 * S);
        animGroup.add(dot);
    }
    sightGeo.dispose();
    dotGeo.dispose();

    if (L.hasHoloOptic) {
        const optZ = L.recMidZ + 0.014 * S;
        const optBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.088 * S, 0.004 * S, 2, 2.4), 0.10);
        const optBase = markNamedPart(makeMesh('carbine_optic_mount', optBaseGeo, matDark));
        optBase.position.set(0, L.topRailY + 0.014 * S, optZ);
        animGroup.add(optBase);
        optBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.040 * S, 0], [0.042 * S, 0],
            [0.036 * S, 0.048 * S], [-0.030 * S, 0.048 * S]
        ], 0.048 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
        const hoodMesh = markNamedPart(makeMesh('carbine_holo_hood', hoodGeo, matBody));
        hoodMesh.position.set(0, L.topRailY + 0.020 * S, optZ);
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.032 * S, 0.030 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const lensMesh = makeMesh('carbine_holo_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.topRailY + 0.044 * S, optZ + 0.036 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const retGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const retMesh = makeMesh('carbine_holo_reticle', retGeo, matGlow, false);
        retMesh.position.set(0, L.topRailY + 0.044 * S, optZ + 0.030 * S);
        animGroup.add(retMesh);
        retGeo.dispose();

        const dialGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 10);
        const dialMesh = makeMesh('carbine_optic_dial', dialGeo, matMetal);
        dialMesh.rotation.z = Math.PI * 0.5;
        dialMesh.position.set(-0.028 * S, L.topRailY + 0.044 * S, optZ);
        animGroup.add(dialMesh);
        dialGeo.dispose();
    }

    const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.lowerW + 0.008 * S, 8);
    for (const [idx, zOff] of [[-0.032 * S], [0.068 * S]].map((v, i) => [i, v[0]])) {
        const pin = makeMesh(`carbine_receiver_pin_${idx}`, pinGeo, matMetal);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, L.lowerY + 0.008 * S, L.recMidZ + zOff);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const slingLoop = makeMesh('carbine_sling_loop', slingGeo, matMetal);
    slingLoop.position.set(L.lowerW * 0.5 + 0.008 * S, L.lowerY + 0.010 * S, L.recRearZ + 0.008 * S);
    animGroup.add(slingLoop);
    slingGeo.dispose();

    const recDecalMat = makeCanvasDecal('mat_carbine_decal_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('MK-IV', 28, 92, w - 56);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SUBSONIC // 30', 28, 168, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 198, w - 56, 16);
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('carbine_receiver_badge', upperMesh, recDecalMat, [0.115 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const magDecalMat = makeCanvasDecal('mat_carbine_decal_mag', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 40, w - 32, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(16, 86, w - 32, 16);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('9x39', 42, 176, w - 84);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.10 });
    mountSurfaceDecal('carbine_mag_stencil', magMesh, magDecalMat, [0.040 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.020 * S], parent: animGroup
    });

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handguardY - L.handguardH * 0.5 - 0.030 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.suppressorEndZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.008 * S, L.recMidZ + 0.014 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_carbine_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(supMesh, { name: 'col_carbine_suppressor', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}