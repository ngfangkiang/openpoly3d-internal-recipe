// Asset: carbine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
// 5-Layer chunky vinyl_chibi tactical carbine with prismatic recoil slide, modular optics & suppressor

export const meta = {
    id: 'carbine',
    name: 'Tactical Carbine',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'carbine', 'rifle', 'firearm', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'reflex_optic', options: ['iron_sights', 'reflex_optic', 'tactical_scope'] },
        hasSuppressor: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, attachmentStyle: 'reflex_optic', hasSuppressor: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB PDW Compact', values: { rarity: 'common', accentColor: '', barrelLength: 0.24, attachmentStyle: 'iron_sights', hasSuppressor: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'DMR Marksman', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.44, attachmentStyle: 'tactical_scope', hasSuppressor: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night-Ops Spec', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.32, attachmentStyle: 'reflex_optic', hasSuppressor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Suppressor', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.38, attachmentStyle: 'iron_sights', hasSuppressor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'cyber_trooper', 'tactical_sidearm', 'holo_target_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.44, 0.34);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sights', 'reflex_optic', 'tactical_scope'], 'reflex_optic');
    const hasSuppressor = Boolean(options.hasSuppressor);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, attachmentStyle, hasSuppressor, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        common: { body: '#4A525D', steel: '#8B96A4', frame: '#2B3038', grip: '#252930', trim: '#7A838E', glow: '#38D9A9' },
        rare: { body: '#3D5066', steel: '#B4C0CE', frame: '#262C36', grip: '#23272E', trim: '#D4A24C', glow: '#00E5FF' },
        epic: { body: '#393E4A', steel: '#A8B6C8', frame: '#21252D', grip: '#1F2229', trim: '#D97B38', glow: '#FF9E2C' },
        legendary: { body: '#C4A77D', steel: '#D2DCE6', frame: '#2D3138', grip: '#3A3128', trim: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bLen = barrelLength * S;
    const hgLen = bLen * 0.68;
    const zRecFront = 0.185 * S;
    const zHgEnd = zRecFront + hgLen;
    const zBarrelTip = zRecFront + bLen;
    const muzzleLen = (hasSuppressor ? 0.145 : 0.068) * S;
    const zMuzzleEnd = zBarrelTip + muzzleLen;

    const L = strictLayout({
        S,
        recW: 0.068 * S,
        lowerH: 0.068 * S,
        upperH: 0.074 * S,
        lowerY: 0.095 * S,
        upperY: 0.158 * S,
        barrelY: 0.162 * S,
        railTopY: 0.204 * S,
        zRecRear: -0.068 * S,
        zRecFront,
        zHgEnd,
        zBarrelTip,
        zMuzzleEnd,
        bLen,
        hgLen,
        muzzleLen,
        stockEndZ: -0.295 * S,
        rBarrel: 0.0155 * S,
        rBuffer: 0.022 * S,
        rSuppressor: 0.027 * S,
        recoilStroke: 0.066 * S
    });

    const matBody = makeMat('mat_carb_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_carb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_carb_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_carb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_carb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_carb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_carb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carb_body) matByName.mat_carb_body.color.set(p.body);
        if (matByName.mat_carb_steel) matByName.mat_carb_steel.color.set(p.steel);
        if (matByName.mat_carb_frame) matByName.mat_carb_frame.color.set(p.frame);
        if (matByName.mat_carb_grip) matByName.mat_carb_grip.color.set(p.grip);
        if (matByName.mat_carb_trim) matByName.mat_carb_trim.color.set(p.trim);
        if (matByName.mat_carb_glow) {
            matByName.mat_carb_glow.color.set(g);
            setDayEmissive(matByName.mat_carb_glow, g, 0.35);
            setNightEmissive(matByName.mat_carb_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip strictly centered at [0, 0, 0]
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.072 * S], [0.016 * S, -0.068 * S],
        [0.032 * S, 0.008 * S], [0.036 * S, 0.072 * S],
        [-0.022 * S, 0.072 * S], [-0.028 * S, 0.002 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('carbine_pistol_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = makeRoundedBox(0.050 * S, 0.016 * S, 0.058 * S, 0.005 * S, 2, 2.5);
    const gripCap = makeMesh('carbine_grip_basecap', gripCapGeo, matFrame);
    gripCap.position.set(0, -0.070 * S, -0.010 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    // 2. Lower & Upper Receiver (stepped widths to prevent coplanar seams)
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.lowerH, 0.244 * S, 0.010 * S, 2, 2.5), 0.12);
    const lowerRec = markNamedPart(makeMesh('carbine_lower_receiver', lowerGeo, matFrame));
    lowerRec.position.set(0, L.lowerY, 0.066 * S);
    animGroup.add(lowerRec);
    lowerGeo.dispose();

    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.94, L.upperH, 0.264 * S, 0.012 * S, 2, 2.5), 0.14);
    const upperRec = markNamedPart(makeMesh('carbine_upper_receiver', upperGeo, matBody));
    upperRec.position.set(0, L.upperY, 0.064 * S);
    animGroup.add(upperRec);
    upperGeo.dispose();

    // Recessed ejection port on -X (right side) & brass deflector
    const ejectGeo = makeRecessedPanel(0.018 * S, 0.034 * S, 0.088 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('carbine_ejection_port', ejectGeo, matFrame);
    ejectPort.position.set(-L.recW * 0.44, L.barrelY, 0.072 * S);
    animGroup.add(ejectPort);
    ejectGeo.dispose();

    const deflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.004 * S, 2, 2.4), 0.10);
    const brassDeflector = makeMesh('carbine_brass_deflector', deflGeo, matBody);
    brassDeflector.position.set(-L.recW * 0.50, L.barrelY, 0.015 * S);
    animGroup.add(brassDeflector);
    deflGeo.dispose();

    // Asymmetric fire-selector & takedown pins on +X (left side)
    const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.recW * 1.14, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, pz] of [[-0.028 * S], [0.155 * S]].map((p, i) => [i, p[0]])) {
        const pin = makeMesh(`carbine_takedown_pin_${idx}`, pinGeo, matTrim);
        pin.position.set(0, L.lowerY + 0.014 * S, pz);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const selGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.032 * S, 0.003 * S, 2, 2.4);
    const selector = makeMesh('carbine_fire_selector', selGeo, matTrim);
    selector.position.set(L.recW * 0.52, L.lowerY + 0.006 * S, 0.018 * S);
    selector.rotation.x = -0.35;
    animGroup.add(selector);
    selGeo.dispose();

    // 512px Receiver Tactical Decal on unobstructed +X upper receiver flank
    const serialMat = makeCanvasDecal('mat_carb_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 28, 20, h - 56);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('CRB-04', 64, 92, w - 88);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('5.56 // AUTO', 64, 152, w - 88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('30 / 30', 64, 212, w - 88);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.22 });
    mountSurfaceDecal('carbine_receiver_badge', upperRec, serialMat, [0.095 * S, 0.046 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.018 * S, 0.0], parent: animGroup
    });

    // 3. Prismatic Recoil Bolt Carrier & Charging Handle (strictly slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, 0.068 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.42, 0.024 * S, 0.092 * S, 0.004 * S, 2, 2.4), 0.12);
    const boltMesh = makeMesh('carbine_bolt_carrier', boltGeo, matSteel);
    boltMesh.position.set(-L.recW * 0.26, 0, 0.004 * S);
    recoilPivot.add(boltMesh);
    boltGeo.dispose();

    const chargeStemGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const chargeStem = makeMesh('carbine_charging_stem', chargeStemGeo, matSteel);
    chargeStem.position.set(L.recW * 0.48, 0.014 * S, -0.022 * S);
    recoilPivot.add(chargeStem);
    chargeStemGeo.dispose();

    const chargeKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.5), 0.12);
    const chargeKnob = makeMesh('carbine_charging_knob', chargeKnobGeo, matTrim);
    chargeKnob.position.set(L.recW * 0.66, 0.014 * S, -0.022 * S);
    recoilPivot.add(chargeKnob);
    chargeKnobGeo.dispose();

    // 4. Trigger Guard & Trigger
    const tgGeo = makeTaperedTube([
        [0, 0.066 * S, 0.020 * S],
        [0, 0.026 * S, 0.036 * S],
        [0, 0.024 * S, 0.094 * S],
        [0, 0.066 * S, 0.112 * S]
    ], 0.0075 * S, 12, 8, { profile: 'rect', aspect: 1.6 });
    const triggerGuard = makeMesh('carbine_trigger_guard', tgGeo, matFrame);
    animGroup.add(triggerGuard);
    tgGeo.dispose();

    const trigGeo = makeTaperedTube([
        [0, 0.068 * S, 0.062 * S],
        [0, 0.048 * S, 0.056 * S],
        [0, 0.036 * S, 0.064 * S]
    ], [0.006 * S, 0.005 * S, 0.004 * S], 8, 6, { profile: 'rect', aspect: 1.4 });
    const triggerMesh = makeMesh('carbine_trigger', trigGeo, matSteel);
    animGroup.add(triggerMesh);
    trigGeo.dispose();

    // 5. Magazine Well & Curved Magazine
    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.08, 0.054 * S, 0.088 * S, 0.008 * S, 2, 2.5), 0.12);
    const magwell = markNamedPart(makeMesh('carbine_magwell', magwellGeo, matBody));
    magwell.position.set(0, 0.056 * S, 0.142 * S);
    animGroup.add(magwell);
    magwellGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.112 * S, 0.064 * S], [0.172 * S, 0.064 * S],
        [0.184 * S, -0.028 * S], [0.204 * S, -0.118 * S],
        [0.142 * S, -0.128 * S], [0.124 * S, -0.034 * S]
    ], 0.044 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
    const magMesh = markNamedPart(makeMesh('carbine_magazine', magGeo, matFrame));
    animGroup.add(magMesh);
    magGeo.dispose();

    const magPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.072 * S, 0.006 * S, 2, 2.5), 0.10);
    const magPad = makeMesh('carbine_mag_baseplate', magPadGeo, matGrip);
    magPad.position.set(0, -0.124 * S, 0.175 * S);
    magPad.rotation.x = 0.18;
    animGroup.add(magPad);
    magPadGeo.dispose();

    const magWinGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    const magWin = makeMesh('carbine_mag_window', magWinGeo, matTrim);
    magWin.position.set(0, -0.046 * S, 0.156 * S);
    magWin.rotation.x = -0.18;
    animGroup.add(magWin);
    magWinGeo.dispose();

    // 6. Collapsible Tactical Stock (-Z)
    const bufGeo = makeLatheProfile([
        [0, 0], [L.rBuffer, 0], [L.rBuffer, 0.215 * S], [0, 0.215 * S]
    ], 14);
    bufGeo.rotateX(-Math.PI * 0.5);
    const bufferTube = markNamedPart(makeMesh('carbine_buffer_tube', bufGeo, matSteel));
    bufferTube.position.set(0, L.barrelY - 0.004 * S, -0.052 * S);
    animGroup.add(bufferTube);
    bufGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.288 * S, 0.068 * S], [-0.246 * S, 0.068 * S],
        [-0.148 * S, 0.128 * S], [-0.148 * S, 0.184 * S],
        [-0.288 * S, 0.188 * S]
    ], 0.052 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2,
        holes: [[[-0.250 * S, 0.100 * S], [-0.186 * S, 0.136 * S], [-0.186 * S, 0.156 * S], [-0.250 * S, 0.156 * S]]]
    }), 0.12);
    const stockBody = markNamedPart(makeMesh('carbine_stock_body', stockGeo, matBody));
    animGroup.add(stockBody);
    stockGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.132 * S, 0.026 * S, 0.008 * S, 2, 2.5), 0.10);
    const buttPad = makeMesh('carbine_stock_buttpad', buttGeo, matGrip);
    buttPad.position.set(0, 0.128 * S, L.stockEndZ);
    animGroup.add(buttPad);
    buttGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.118 * S, 0.008 * S, 2, 2.5), 0.10);
    const cheekRest = makeMesh('carbine_cheek_rest', cheekGeo, matGrip);
    cheekRest.position.set(0, 0.186 * S, -0.214 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
    const slingLoop = makeMesh('carbine_sling_swivel', slingGeo, matTrim);
    slingLoop.position.set(0.030 * S, 0.112 * S, -0.242 * S);
    slingLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(slingLoop);
    slingGeo.dispose();

    // 7. Chunky Perforated Handguard, Top Rail & Foregrip (+Z)
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, 0.072 * S, L.hgLen + 0.020 * S, 0.012 * S, 2, 2.5), 0.14);
    const handguard = markNamedPart(makeMesh('carbine_handguard', hgGeo, matBody));
    handguard.position.set(0, L.barrelY - 0.002 * S, L.zRecFront + L.hgLen * 0.5 - 0.006 * S);
    animGroup.add(handguard);
    hgGeo.dispose();

    // Side M-LOK cooling recesses on +X and -X handguard flanks
    const slotCount = Math.max(2, Math.floor(L.hgLen / (0.068 * S)));
    const slotSpacing = (L.hgLen - 0.048 * S) / Math.max(1, slotCount);
    const ventGeoL = makeRecessedPanel(0.014 * S, 0.020 * S, slotSpacing * 0.72, 0.004 * S, 0.009 * S, 0.002 * S, { upAxis: '+x' });
    const ventGeoR = makeRecessedPanel(0.014 * S, 0.020 * S, slotSpacing * 0.72, 0.004 * S, 0.009 * S, 0.002 * S, { upAxis: '-x' });
    for (let i = 0; i < slotCount; i++) {
        const vz = L.zRecFront + 0.026 * S + (i + 0.5) * slotSpacing;
        const vL = makeMesh(`carbine_hg_vent_l_${i}`, ventGeoL, matFrame);
        vL.position.set(L.recW * 0.40, L.barrelY - 0.002 * S, vz);
        animGroup.add(vL);
        const vR = makeMesh(`carbine_hg_vent_r_${i}`, ventGeoR, matFrame);
        vR.position.set(-L.recW * 0.40, L.barrelY - 0.002 * S, vz);
        animGroup.add(vR);
    }
    ventGeoL.dispose();
    ventGeoR.dispose();

    // Continuous Picatinny top rail + discrete lugs
    const railLen = (L.zHgEnd - 0.014 * S) - (L.zRecRear + 0.012 * S);
    const railCenterZ = ((L.zHgEnd - 0.014 * S) + (L.zRecRear + 0.012 * S)) * 0.5;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, railLen, 0.003 * S, 2, 2.4), 0.10);
    const topRail = markNamedPart(makeMesh('carbine_top_rail', railBaseGeo, matFrame));
    topRail.position.set(0, L.railTopY - 0.006 * S, railCenterZ);
    animGroup.add(topRail);
    railBaseGeo.dispose();

    const lugCount = Math.max(8, Math.floor(railLen / (0.026 * S)));
    const lugGeo = makeRoundedBox(0.036 * S, 0.007 * S, 0.013 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < lugCount; i++) {
        const lz = (L.zRecRear + 0.022 * S) + (i / (lugCount - 1)) * (railLen - 0.020 * S);
        const lug = makeMesh(`carbine_rail_lug_${i}`, lugGeo, matFrame);
        lug.position.set(0, L.railTopY + 0.003 * S, lz);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Angled Foregrip under handguard
    const fgZ = L.zRecFront + L.hgLen * 0.56;
    const fgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [fgZ - 0.044 * S, 0.128 * S], [fgZ + 0.044 * S, 0.128 * S],
        [fgZ + 0.030 * S, 0.092 * S], [fgZ - 0.024 * S, 0.106 * S]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.10);
    const foregrip = markNamedPart(makeMesh('carbine_angled_foregrip', fgGeo, matGrip));
    animGroup.add(foregrip);
    fgGeo.dispose();

    // 8. Barrel, Gas Block & Muzzle Brake / Suppressor (Zero-Obstruction +Z Bore Corridor)
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.030 * S],
        [L.rBarrel, 0.036 * S], [L.rBarrel, L.bLen + 0.015 * S], [0, L.bLen + 0.015 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('carbine_barrel', barrelGeo, matSteel));
    barrelMesh.position.set(0, L.barrelY, L.zRecFront - 0.010 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.046 * S, 0.030 * S, 0.006 * S, 2, 2.5), 0.12);
    const gasBlock = makeMesh('carbine_gas_block', gbGeo, matFrame);
    gasBlock.position.set(0, L.barrelY + 0.006 * S, L.zHgEnd + 0.016 * S);
    animGroup.add(gasBlock);
    gbGeo.dispose();

    if (hasSuppressor) {
        const supGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.25, 0], [L.rSuppressor, 0.014 * S],
            [L.rSuppressor, 0.048 * S], [L.rSuppressor * 0.90, 0.054 * S],
            [L.rSuppressor, 0.060 * S], [L.rSuppressor, 0.098 * S],
            [L.rSuppressor * 0.90, 0.104 * S], [L.rSuppressor, 0.110 * S],
            [L.rSuppressor, L.muzzleLen - 0.006 * S], [L.rSuppressor * 0.82, L.muzzleLen],
            [0, L.muzzleLen]
        ], 18);
        supGeo.rotateX(Math.PI * 0.5);
        const supMesh = markNamedPart(makeMesh('carbine_suppressor', supGeo, matFrame));
        supMesh.position.set(0, L.barrelY, L.zBarrelTip - 0.004 * S);
        animGroup.add(supMesh);
        supGeo.dispose();
    } else {
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.036 * S, L.muzzleLen, 0.006 * S, 2, 2.5), 0.14);
        const brakeMesh = markNamedPart(makeMesh('carbine_muzzle_brake', brakeGeo, matFrame));
        brakeMesh.position.set(0, L.barrelY, L.zBarrelTip + L.muzzleLen * 0.5 - 0.004 * S);
        animGroup.add(brakeMesh);
        brakeGeo.dispose();

        const portGeoL = makeRecessedPanel(0.010 * S, 0.018 * S, 0.036 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '+x' });
        const portGeoR = makeRecessedPanel(0.010 * S, 0.018 * S, 0.036 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '-x' });
        const pL = makeMesh('carbine_brake_port_l', portGeoL, matSteel);
        pL.position.set(0.018 * S, L.barrelY, L.zBarrelTip + L.muzzleLen * 0.52);
        animGroup.add(pL);
        const pR = makeMesh('carbine_brake_port_r', portGeoR, matSteel);
        pR.position.set(-0.018 * S, L.barrelY, L.zBarrelTip + L.muzzleLen * 0.52);
        animGroup.add(pR);
        portGeoL.dispose();
        portGeoR.dispose();
    }

    // Dark recessed bore face strictly at muzzle tip (never protrudes past zMuzzleEnd)
    const boreGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.62, 0], [L.rBarrel * 0.62, 0.005 * S], [0, 0.005 * S]
    ], 12);
    boreGeo.rotateX(Math.PI * 0.5);
    const boreFace = makeMesh('carbine_bore_muzzle', boreGeo, matGrip);
    boreFace.position.set(0, L.barrelY, L.zMuzzleEnd - 0.004 * S);
    animGroup.add(boreFace);
    boreGeo.dispose();

    // 9. Asymmetric Side Laser/Status Core Module under core_pivot (role: 'energy_core')
    const coreZ = L.zHgEnd - 0.044 * S;
    const laserBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.068 * S, 0.006 * S, 2, 2.5), 0.12);
    const laserBox = markNamedPart(makeMesh('carbine_laser_module', laserBoxGeo, matFrame));
    laserBox.position.set(L.recW * 0.54, L.barrelY - 0.002 * S, coreZ);
    animGroup.add(laserBox);
    laserBoxGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.recW * 0.54, L.barrelY - 0.002 * S, coreZ + 0.034 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('carbine_core_emitter', emitterGeo, matGlow, false));
    emitterGeo.dispose();

    // 10. Modular Top Attachment (iron_sights | reflex_optic | tactical_scope)
    if (attachmentStyle === 'iron_sights') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.032 * S, 0.005 * S, 2, 2.5), 0.12);
        const rearSight = markNamedPart(makeMesh('carbine_rear_sight', rearSightGeo, matFrame));
        rearSight.position.set(0, L.railTopY + 0.022 * S, -0.028 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.028 * S, 0.005 * S, 2, 2.5), 0.12);
        const frontSight = markNamedPart(makeMesh('carbine_front_sight', frontSightGeo, matFrame));
        frontSight.position.set(0, L.railTopY + 0.023 * S, L.zHgEnd - 0.028 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();

        const dotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const tritDot = makeMesh('carbine_front_tritium', dotGeo, matGlow, false);
        tritDot.position.set(0, L.railTopY + 0.036 * S, L.zHgEnd - 0.028 * S);
        animGroup.add(tritDot);
        dotGeo.dispose();
    } else if (attachmentStyle === 'reflex_optic') {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.098 * S, 0.005 * S, 2, 2.5), 0.12);
        const opticBase = markNamedPart(makeMesh('carbine_reflex_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.railTopY + 0.012 * S, 0.068 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, 0], [0.024 * S, 0], [0.026 * S, 0.044 * S],
            [0.016 * S, 0.052 * S], [-0.016 * S, 0.052 * S], [-0.026 * S, 0.044 * S]
        ], 0.072 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.016 * S, 0.010 * S], [0.016 * S, 0.010 * S], [0.016 * S, 0.040 * S], [-0.016 * S, 0.040 * S]]]
        }), 0.14);
        const opticHood = markNamedPart(makeMesh('carbine_reflex_hood', hoodGeo, matBody));
        opticHood.position.set(0, L.railTopY + 0.018 * S, 0.068 * S);
        animGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.030 * S, 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.4);
        const opticLens = makeMesh('carbine_reflex_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.railTopY + 0.044 * S, 0.076 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();

        const retGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const reticle = makeMesh('carbine_reflex_reticle', retGeo, matGlow, false);
        reticle.position.set(0, L.railTopY + 0.044 * S, 0.076 * S);
        animGroup.add(reticle);
        retGeo.dispose();

        const dialGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);
        dialGeo.rotateZ(-Math.PI * 0.5);
        const windDial = makeMesh('carbine_reflex_dial', dialGeo, matTrim);
        windDial.position.set(0.022 * S, L.railTopY + 0.016 * S, 0.080 * S);
        animGroup.add(windDial);
        dialGeo.dispose();
    } else {
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.022 * S, 0.132 * S, 0.005 * S, 2, 2.5), 0.12);
        const scopeMount = markNamedPart(makeMesh('carbine_scope_mount', mountGeo, matFrame));
        scopeMount.position.set(0, L.railTopY + 0.012 * S, 0.060 * S);
        animGroup.add(scopeMount);
        mountGeo.dispose();

        for (const [idx, rz] of [[0.014 * S], [0.106 * S]].map((p, i) => [i, p[0]])) {
            const ring = makeStrutBetween(`carbine_scope_ring_${idx}`, [0, L.railTopY + 0.016 * S, rz], [0, L.railTopY + 0.052 * S, rz], 0.016 * S, matFrame, { embed: 0.006 * S, parent: animGroup });
            markNamedPart(ring);
        }

        const scopeGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.048 * S],
            [0.017 * S, 0.064 * S], [0.017 * S, 0.148 * S],
            [0.026 * S, 0.172 * S], [0.026 * S, 0.216 * S], [0, 0.216 * S]
        ], 18);
        scopeGeo.rotateX(Math.PI * 0.5);
        const scopeBody = markNamedPart(makeMesh('carbine_scope_tube', scopeGeo, matBody));
        scopeBody.position.set(0, L.railTopY + 0.054 * S, -0.042 * S);
        animGroup.add(scopeBody);
        scopeGeo.dispose();

        const lensObjGeo = makeLatheProfile([
            [0, 0], [0.021 * S, 0], [0.021 * S, 0.006 * S], [0, 0.006 * S]
        ], 14);
        lensObjGeo.rotateX(Math.PI * 0.5);
        const lensObj = makeMesh('carbine_scope_lens_front', lensObjGeo, matGlass, false);
        lensObj.position.set(0, L.railTopY + 0.054 * S, 0.172 * S);
        animGroup.add(lensObj);
        lensObjGeo.dispose();

        const turGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0, 0.016 * S]
        ], 10);
        const topTurret = makeMesh('carbine_scope_turret_top', turGeo, matTrim);
        topTurret.position.set(0, L.railTopY + 0.068 * S, 0.062 * S);
        animGroup.add(topTurret);
        turGeo.dispose();

        const indGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const scopeInd = makeMesh('carbine_scope_glow_dot', indGeo, matGlow, false);
        scopeInd.position.set(0, L.railTopY + 0.084 * S, 0.062 * S);
        animGroup.add(scopeInd);
        indGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.104 * S, fgZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.zMuzzleEnd + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, 0.065 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, 0.118 * S, fgZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([stockBody, lowerRec, upperRec, handguard, barrelMesh], {
        name: 'col_carbine_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripMesh, magMesh], {
        name: 'col_carbine_lower', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}