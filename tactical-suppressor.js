// Asset: tactical_suppressor | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tactical QD suppressor pickup with thermal mirage wrap, vent shroud & articulated latch.
export const meta = {
    id: 'tactical_suppressor',
    name: 'Tactical Suppressor',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'quick_detach_latch'],
    sceneTags: ['suppressor', 'silencer', 'tactical', 'military', 'attachment', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_olive', options: ['matte_olive', 'obsidian_ops', 'desert_tan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.58, step: 0.04 },
        hasThermalWrap: { type: 'boolean', group: 'structure', default: true },
        hasVentShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger QD Suppressor', values: { colorway: 'matte_olive', accentColor: '', bodyLength: 0.46, hasThermalWrap: true, hasVentShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Sub-Compact', values: { colorway: 'obsidian_ops', accentColor: '', bodyLength: 0.36, hasThermalWrap: false, hasVentShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy DMR Canister', values: { colorway: 'desert_tan', accentColor: '', bodyLength: 0.58, hasThermalWrap: true, hasVentShroud: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Thermal', values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', bodyLength: 0.48, hasThermalWrap: true, hasVentShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fluted Desert Spec', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', bodyLength: 0.42, hasThermalWrap: false, hasVentShroud: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_reflex_optic', 'extended_ammo_magazine', 'tactical_ammo_crate', 'cyber_recon_carbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_olive', 'obsidian_ops', 'desert_tan'], 'matte_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.36, 0.58, 0.46);
    const hasThermalWrap = options.hasThermalWrap !== undefined ? Boolean(options.hasThermalWrap) : true;
    const hasVentShroud = options.hasVentShroud !== undefined ? Boolean(options.hasVentShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasThermalWrap, hasVentShroud, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: colorway === 'obsidian_ops' ? 'epic' : 'rare'
    });

    const PALETTES = {
        matte_olive: { body: '#4A5C48', metal: '#6E7A88', dark: '#272D35', brass: '#D4A24C', wrap: '#3A4439', rubber: '#22262C', glow: '#38E89A' },
        obsidian_ops: { body: '#343B46', metal: '#8490A0', dark: '#1F242C', brass: '#C89B48', wrap: '#2A2F38', rubber: '#1C2026', glow: '#00E5FF' },
        desert_tan: { body: '#B59B74', metal: '#68717C', dark: '#2D3138', brass: '#D8A64E', wrap: '#8B7454', rubber: '#26292E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfLen = bodyLength * 0.5 * S;
    const rCollar = 0.086 * S;
    const collarFlat = rCollar * Math.cos(Math.PI / 8);
    const zRearCollar = -halfLen + 0.056 * S;
    const zFrontCollar = halfLen - 0.054 * S;
    const zMidStart = -halfLen + 0.090 * S;
    const zMidEnd = halfLen - 0.084 * S;
    const midSpan = Math.max(0.12 * S, zMidEnd - zMidStart);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfLen,
        rBody: 0.068 * S,
        rCollar,
        collarFlat,
        rBore: 0.025 * S,
        rWrap: 0.077 * S,
        zRearCollar,
        zFrontCollar,
        zMidStart,
        zMidEnd,
        midSpan,
        zWrapStart: zMidStart + 0.008 * S,
        zWrapEnd: zMidStart + midSpan * 0.62,
        zVentStart: zMidStart + midSpan * 0.67,
        zVentEnd: zMidEnd - 0.006 * S,
        hasThermalWrap,
        hasVentShroud
    });

    const matBody = makeMat('mat_supp_body', 'primary_surface', {
        color: pal.body, roughness: 0.50, metalness: 0.24, hdrMetalness: 0.45,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMetal = makeMat('mat_supp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDark = makeMat('mat_supp_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_supp_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWrap = makeMat('mat_supp_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_supp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_supp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_supp_body) matByName.mat_supp_body.color.set(p.body);
        if (matByName.mat_supp_metal) matByName.mat_supp_metal.color.set(p.metal);
        if (matByName.mat_supp_dark) matByName.mat_supp_dark.color.set(p.dark);
        if (matByName.mat_supp_brass) matByName.mat_supp_brass.color.set(p.brass);
        if (matByName.mat_supp_wrap) matByName.mat_supp_wrap.color.set(p.wrap);
        if (matByName.mat_supp_rubber) matByName.mat_supp_rubber.color.set(p.rubber);
        if (matByName.mat_supp_glow) {
            matByName.mat_supp_glow.color.set(g);
            setDayEmissive(matByName.mat_supp_glow, g, 0.35);
            setNightEmissive(matByName.mat_supp_glow, g, 1.45);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const canisterProfile = [
        [0, -L.halfLen + 0.028 * S],
        [L.rBore * 1.15, -L.halfLen + 0.028 * S],
        [L.rBore * 1.28, -L.halfLen],
        [L.rBody * 0.72, -L.halfLen],
        [L.rBody * 0.80, -L.halfLen + 0.018 * S],
        [L.rBody * 0.96, -L.halfLen + 0.024 * S],
        [L.rBody * 0.96, L.zMidStart - 0.008 * S],
        [L.rBody, L.zMidStart],
        [L.rBody, L.zMidEnd],
        [L.rBody * 0.96, L.zMidEnd + 0.010 * S],
        [L.rBody * 0.92, L.halfLen - 0.016 * S],
        [L.rBody * 0.78, L.halfLen],
        [L.rBore * 1.24, L.halfLen],
        [L.rBore, L.halfLen - 0.032 * S],
        [0, L.halfLen - 0.032 * S]
    ];
    const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile(canisterProfile, 24), 0.12);
    const canisterMesh = markNamedPart(makeMesh('suppressor_main_canister', canisterGeo, matBody));
    canisterMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(canisterMesh);
    canisterGeo.dispose();

    const rearCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCollar), 0.052 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const rearCollar = markNamedPart(makeMesh('suppressor_rear_qd_collar', rearCollarGeo, matMetal));
    rearCollar.position.set(0, 0, L.zRearCollar);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const frontCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCollar), 0.044 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const frontCollar = markNamedPart(makeMesh('suppressor_front_collar', frontCollarGeo, matMetal));
    frontCollar.position.set(0, 0, L.zFrontCollar);
    animGroup.add(frontCollar);
    frontCollarGeo.dispose();

    const knurlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfLen - 0.006 * S],
        [L.rBody * 0.64, -L.halfLen - 0.006 * S],
        [L.rBody * 0.78, -L.halfLen + 0.004 * S],
        [L.rBody * 0.78, -L.halfLen + 0.028 * S],
        [0, -L.halfLen + 0.028 * S]
    ], 20), 0.10);
    const knurlRing = markNamedPart(makeMesh('suppressor_knurled_mount', knurlGeo, matDark));
    knurlRing.rotation.x = Math.PI * 0.5;
    animGroup.add(knurlRing);
    knurlGeo.dispose();

    const frontCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.halfLen - 0.028 * S],
        [L.rBore * 1.10, L.halfLen - 0.028 * S],
        [L.rBore * 1.18, L.halfLen - 0.006 * S],
        [L.rBore * 0.90, L.halfLen - 0.006 * S],
        [L.rBore * 0.85, L.halfLen - 0.020 * S],
        [0, L.halfLen - 0.020 * S]
    ], 18), 0.12);
    const frontCore = makeMesh('suppressor_front_baffle_core', frontCoreGeo, matBrass);
    frontCore.rotation.x = Math.PI * 0.5;
    animGroup.add(frontCore);
    frontCoreGeo.dispose();

    for (const [idx, zRing] of [[1, L.zMidStart + 0.002 * S], [2, L.zMidEnd - 0.002 * S]]) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody * 0.94, zRing - 0.008 * S],
            [L.rBody + 0.007 * S, zRing - 0.005 * S],
            [L.rBody + 0.007 * S, zRing + 0.005 * S],
            [L.rBody * 0.94, zRing + 0.008 * S]
        ], 22), 0.12);
        const ringMesh = makeMesh(`suppressor_seam_ring_${idx}`, ringGeo, matDark);
        ringMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    for (const [tag, zPad] of [['rear', L.zRearCollar], ['front', L.zFrontCollar]]) {
        const padGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.036 * S, 0.004 * S, 2, 2.4);
        const padMesh = makeMesh(`suppressor_wear_pad_${tag}`, padGeo, matRubber);
        padMesh.position.set(0, -L.collarFlat - 0.002 * S, zPad);
        animGroup.add(padMesh);
        padGeo.dispose();
    }

    const qdPivot = markNamedPart(mountPivotAtLocal('qd_latch_pivot', animGroup, [L.collarFlat - 0.004 * S, 0, L.zRearCollar - 0.014 * S], {
        role: 'qd_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 32] }
    }));
    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 8);
    qdPivot.add(makeMesh('qd_latch_pin', pinGeo, matBrass));
    pinGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.052 * S, 0.005 * S, 2, 2.4), 0.12);
    const leverMesh = makeMesh('qd_latch_lever', leverGeo, matDark);
    leverMesh.position.set(0.010 * S, 0, 0.020 * S);
    qdPivot.add(leverMesh);
    leverGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.12);
    const tabMesh = makeMesh('qd_latch_thumb_tab', tabGeo, matBrass);
    tabMesh.position.set(0.016 * S, 0, 0.044 * S);
    qdPivot.add(tabMesh);
    tabGeo.dispose();

    const indexLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4), 0.12);
    const indexLug = markNamedPart(makeMesh('suppressor_rear_index_lug', indexLugGeo, matDark));
    indexLug.position.set(0, L.collarFlat + 0.004 * S, L.zRearCollar);
    animGroup.add(indexLug);
    indexLugGeo.dispose();

    const dotGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const tritiumDot = makeMesh('suppressor_tritium_dot', dotGeo, matGlow, false);
    tritiumDot.position.set(0, L.collarFlat + 0.013 * S, L.zRearCollar - 0.006 * S);
    animGroup.add(tritiumDot);
    dotGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.014 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rCollar * 0.92);
        const by = Math.sin(ang) * (L.rCollar * 0.92);
        for (const [bTag, bz] of [['r', L.zRearCollar], ['f', L.zFrontCollar]]) {
            const bolt = makeMesh(`suppressor_collar_bolt_${bTag}_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(bx, by, bz);
            bolt.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const specBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, 0.038 * S, 0.040 * S, 0.005 * S, 0.004 * S, 0.003 * S, { upAxis: '+x' }), 0.10);
    const specBay = markNamedPart(makeMesh('suppressor_spec_plate', specBayGeo, matDark));
    specBay.position.set(L.collarFlat + 0.003 * S, 0, L.zFrontCollar);
    animGroup.add(specBay);
    specBayGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_supp_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('QD-04', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('5.56 NATO', w * 0.5, h * 0.72, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.22, h * 0.80, w * 0.56, 12);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('suppressor_spec_decal', specBay, specDecalMat, [0.028 * S, 0.026 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (L.hasThermalWrap) {
        const wrapLen = L.zWrapEnd - L.zWrapStart;
        const wrapProfile = [[L.rBody - 0.002 * S, L.zWrapStart]];
        const wrapSegs = 6;
        for (let i = 0; i <= wrapSegs; i++) {
            const t = i / wrapSegs;
            const zPos = L.zWrapStart + t * wrapLen;
            const rib = (i === 0 || i === wrapSegs) ? 0 : (i % 2 === 1 ? 0.004 * S : -0.001 * S);
            wrapProfile.push([L.rWrap + rib, zPos]);
        }
        wrapProfile.push([L.rBody - 0.002 * S, L.zWrapEnd]);
        const wrapGeo = makeLatheProfile(wrapProfile, 24);
        const wrapMesh = markNamedPart(makeMesh('suppressor_thermal_wrap', wrapGeo, matWrap));
        wrapMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const zStrap = L.zWrapStart + wrapLen * (0.20 + k * 0.30);
            const strapPts = [];
            for (let s = 0; s <= 16; s++) {
                const ang = (s / 16) * Math.PI * 2;
                const rLoop = L.rWrap + 0.0055 * S;
                strapPts.push([Math.cos(ang) * rLoop, Math.sin(ang) * rLoop, zStrap]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.006 * S, 20, 6, { profile: 'strap', closed: true });
            animGroup.add(makeMesh(`suppressor_bungee_loop_${k + 1}`, strapGeo, matRubber));
            strapGeo.dispose();
        }

        const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.5), 0.10);
        const toggleMesh = markNamedPart(makeMesh('suppressor_cord_lock', toggleGeo, matBrass));
        toggleMesh.position.set(L.rWrap + 0.006 * S, 0.016 * S, L.zWrapStart + wrapLen * 0.50);
        animGroup.add(toggleMesh);
        toggleGeo.dispose();

        const patchGeo = makeRoundedBox(0.012 * S, 0.036 * S, Math.min(0.072 * S, wrapLen * 0.55), 0.004 * S, 2, 2.4);
        const patchMesh = makeMesh('suppressor_velcro_patch', patchGeo, matRubber);
        patchMesh.position.set(-(L.rWrap + 0.002 * S), 0.008 * S, L.zWrapStart + wrapLen * 0.50);
        animGroup.add(patchMesh);
        patchGeo.dispose();
    }

    if (L.hasVentShroud) {
        const ventLen = Math.max(0.032 * S, L.zVentEnd - L.zVentStart);
        const ventCenterZ = (L.zVentStart + L.zVentEnd) * 0.5;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + Math.PI / 6;
            const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, ventLen, 0.004 * S, 2, 2.4), 0.12);
            const finMesh = makeMesh(`suppressor_cooling_fin_${i + 1}`, finGeo, matMetal);
            const rFin = L.rBody + 0.003 * S;
            finMesh.position.set(Math.cos(ang) * rFin, Math.sin(ang) * rFin, ventCenterZ);
            finMesh.rotation.z = ang;
            animGroup.add(finMesh);
            finGeo.dispose();
        }

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.048 * S, 0.006 * S, 2, 2.5), 0.12);
        const podMesh = markNamedPart(makeMesh('suppressor_sensor_pod', podGeo, matDark));
        podMesh.position.set(0, L.collarFlat + 0.009 * S, L.zFrontCollar);
        animGroup.add(podMesh);
        podGeo.dispose();

        const ledGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
        const ledMesh = makeMesh('suppressor_thermal_led', ledGeo, matGlow, false);
        ledMesh.position.set(0, L.collarFlat + 0.021 * S, L.zFrontCollar - 0.006 * S);
        animGroup.add(ledMesh);
        ledGeo.dispose();

        for (let p = 0; p < 4; p++) {
            const ang = (p * Math.PI) * 0.5;
            const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.003 * S, 2, 2.4), 0.14);
            const prongMesh = makeMesh(`suppressor_muzzle_prong_${p + 1}`, prongGeo, matDark);
            const rProng = L.rBody * 0.66;
            prongMesh.position.set(Math.cos(ang) * rProng, Math.sin(ang) * rProng, L.halfLen + 0.004 * S);
            prongMesh.rotation.z = ang;
            animGroup.add(prongMesh);
            prongGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.halfLen + 0.014 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_suppressor_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}