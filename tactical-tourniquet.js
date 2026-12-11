// Asset: tactical_tourniquet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_tourniquet',
    name: 'Tactical Tourniquet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical', 'tactical_gear'],
    sceneTags: ['tourniquet', 'medical', 'tactical', 'ifak', 'consumable', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'rescue_orange', 'coyote_tan', 'ranger_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strapThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasMolleHolder: { type: 'boolean', group: 'structure', default: true },
        hasTraumaMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'CAT-7 Tactical Black', values: { colorway: 'tactical_black', accentColor: '', strapThickness: 1.0, hasMolleHolder: true, hasTraumaMarker: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Coyote Minimal', values: { colorway: 'coyote_tan', accentColor: '', strapThickness: 0.80, hasMolleHolder: false, hasTraumaMarker: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Ranger IFAK Rig', values: { colorway: 'ranger_green', accentColor: '', strapThickness: 1.25, hasMolleHolder: true, hasTraumaMarker: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Ops Chem-Beacon', values: { colorway: 'tactical_black', accentColor: '#00E5FF', strapThickness: 1.05, hasMolleHolder: true, hasTraumaMarker: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Orange Field Unit', values: { colorway: 'rescue_orange', accentColor: '#FF3B4B', strapThickness: 0.95, hasMolleHolder: false, hasTraumaMarker: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ifak_medkit', 'combat_stim_injector', 'trauma_bandage_pack', 'field_med_splint'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_black', 'rescue_orange', 'coyote_tan', 'ranger_green'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strapThickness = clamp(options.strapThickness, 0.8, 1.25, 1.0);
    const hasMolleHolder = options.hasMolleHolder !== undefined ? Boolean(options.hasMolleHolder) : true;
    const hasTraumaMarker = options.hasTraumaMarker !== undefined ? Boolean(options.hasTraumaMarker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, strapThickness, hasMolleHolder, hasTraumaMarker, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_black: { webbing: '#2B3038', polymer: '#3D4450', metal: '#9AA6B4', holster: '#323842', accent: '#D93644', beacon: '#00E5FF', strap: '#E8EDF2' },
        rescue_orange:  { webbing: '#E06224', polymer: '#353C46', metal: '#B8C4D0', holster: '#2D333C', accent: '#C93B4B', beacon: '#FF9E2C', strap: '#FFF6E5' },
        coyote_tan:     { webbing: '#9C7E58', polymer: '#6E583D', metal: '#8E949E', holster: '#7D6446', accent: '#C93B4B', beacon: '#56E39F', strap: '#EDE4D3' },
        ranger_green:   { webbing: '#3F5443', polymer: '#2E3B31', metal: '#98A4AE', holster: '#354739', accent: '#D93644', beacon: '#FF9E2C', strap: '#E5ECE6' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_black;
    const accentHex = resolveHex(accentColor, pal.accent);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S, T: strapThickness,
        bodyW: 0.148 * S,
        bodyH: 0.355 * S,
        bodyD: 0.084 * S * strapThickness,
        plateW: 0.128 * S,
        plateH: 0.255 * S,
        plateD: 0.022 * S,
        holsterH: 0.188 * S,
        holsterWall: 0.012 * S,
        rRod: 0.014 * S,
        rodLen: 0.248 * S,
        clipSpanX: 0.036 * S,
        rMarker: 0.012 * S,
        markerLen: 0.215 * S,
        rBeacon: 0.010 * S,
        beaconLen: 0.145 * S,
        rSnap: 0.011 * S
    });

    const plateZ = L.bodyD * 0.5 + L.plateD * 0.5 - 0.008 * S;
    const plateFrontZ = plateZ + L.plateD * 0.5;
    const clipY = L.bodyH * 0.72;
    const windlassY = L.bodyH * 0.49;
    const windlassZ = plateFrontZ + 0.024 * S;
    const holsterW = L.bodyW + L.holsterWall * 2 + 0.008 * S;
    const holsterD = L.bodyD + L.holsterWall * 2 + 0.008 * S;

    const matWebbing = makeMat('mat_tq_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matPolymer = makeMat('mat_tq_polymer', 'primary_surface', {
        color: pal.polymer, roughness: 0.50, metalness: 0.06, microKind: 'rubber', weathering: 'subtle'
    });
    const matHolster = makeMat('mat_tq_holster', 'secondary_trim', {
        color: pal.holster, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_tq_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matTimeStrap = makeMat('mat_tq_time_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matRedTab = makeMat('mat_tq_red_tab', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.05, microKind: 'rubber'
    });
    const matMarkerBody = makeMat('mat_tq_marker', 'primary_surface', {
        color: '#252930', roughness: 0.36, metalness: 0.12
    });
    const matBeaconCore = makeMat('mat_tq_beacon_core', 'emissive_core', {
        color: beaconHex, roughness: 0.16, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeaconGlass = makeMat('mat_tq_beacon_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });

    const decalTimeMat = makeCanvasDecal('mat_tq_time_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#333A44';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D93644';
        ctx.fillRect(34, h * 0.36, 48, 18);
        ctx.fillRect(49, h * 0.22, 18, 48);
        ctx.fillStyle = '#1E242C';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIME:', 106, h * 0.50, 145);
        ctx.strokeStyle = '#525964';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(260, h * 0.68);
        ctx.lineTo(w - 32, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#525964';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('__ : __', 274, h * 0.45, w - 310);
    }, {
        width: 512, height: 160, roughness: 0.72, metalness: 0.02, transparent: false,
        nightEmissive: '#B8D8E8', nightEmissiveIntensity: 0.22
    });

    const decalStencilMat = makeCanvasDecal('mat_tq_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAT-7 // TQ', w * 0.5, h * 0.5, w - 24);
    }, {
        width: 512, height: 128, roughness: 0.60, metalness: 0.04, transparent: true, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
        const aHex = rHex(applied.accentColor, p.accent);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tq_webbing) matByName.mat_tq_webbing.color.set(p.webbing);
        if (matByName.mat_tq_polymer) matByName.mat_tq_polymer.color.set(p.polymer);
        if (matByName.mat_tq_holster) matByName.mat_tq_holster.color.set(p.holster);
        if (matByName.mat_tq_metal) matByName.mat_tq_metal.color.set(p.metal);
        if (matByName.mat_tq_time_strap) matByName.mat_tq_time_strap.color.set(p.strap);
        if (matByName.mat_tq_red_tab) matByName.mat_tq_red_tab.color.set(aHex);
        if (matByName.mat_tq_beacon_core) {
            matByName.mat_tq_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_tq_beacon_core, bHex, 0.30);
            setNightEmissive(matByName.mat_tq_beacon_core, bHex, 1.45);
        }
    });

    // 1. Primary Massing: Multi-fold Tactical Nylon Webbing
    const coreGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, 2.35);
    const coreMesh = markNamedPart(makeMesh('webbing_core_fold', coreGeo, matWebbing));
    coreMesh.position.set(0, L.bodyH * 0.5, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const heelGeo = makeRoundedBox(L.bodyW * 0.94, 0.024 * S, L.bodyD * 1.06, 0.008 * S, 2, 2.3);
    const heelMesh = makeMesh('webbing_bottom_heel', heelGeo, matWebbing);
    heelMesh.position.set(0, 0.012 * S, 0);
    animGroup.add(heelMesh);
    heelGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const wrapPts = [
            [sgn * (L.bodyW * 0.44), 0.032 * S, -L.bodyD * 0.36],
            [sgn * (L.bodyW * 0.50), L.bodyH * 0.25, -L.bodyD * 0.14],
            [sgn * (L.bodyW * 0.50), L.bodyH * 0.55, L.bodyD * 0.04],
            [sgn * (L.bodyW * 0.48), L.bodyH * 0.85, -L.bodyD * 0.08],
            [sgn * (L.bodyW * 0.38), L.bodyH * 0.97, -L.bodyD * 0.22]
        ];
        const wrapGeo = makeTaperedTube(wrapPts, 0.012 * S, 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [sgn, 0, 0] });
        animGroup.add(makeMesh(`webbing_side_wrap_${tag}_${idx + 1}`, wrapGeo, matWebbing));
        wrapGeo.dispose();
    }

    const rearFold1Geo = makeRoundedBox(L.bodyW * 0.86, L.bodyH * 0.42, 0.014 * S, 0.005 * S, 2, 2.3);
    const rearFold1 = makeMesh('webbing_rear_fold_upper', rearFold1Geo, matWebbing);
    rearFold1.position.set(0, L.bodyH * 0.72, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rearFold1);
    rearFold1Geo.dispose();

    const rearFold2Geo = makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.34, 0.014 * S, 0.005 * S, 2, 2.3);
    const rearFold2 = makeMesh('webbing_rear_fold_lower', rearFold2Geo, matWebbing);
    rearFold2.position.set(0, L.bodyH * 0.30, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rearFold2);
    rearFold2Geo.dispose();

    for (const [bi, by] of [0.56, 0.86].entries()) {
        const barGeo = makeRoundedBox(L.bodyW * 0.70, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const bar = makeMesh(`webbing_bartack_${bi + 1}`, barGeo, matPolymer);
        bar.position.set(0, L.bodyH * by, -L.bodyD * 0.5 - 0.007 * S);
        animGroup.add(bar);
        barGeo.dispose();
    }

    // 2. Top Single-Routing Friction Buckle
    const buckleY = L.bodyH + 0.018 * S;
    const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.bodyW * 1.04, 0.056 * S, L.bodyD * 0.64, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }
    ));
    const buckleMesh = markNamedPart(makeMesh('buckle_frame', buckleGeo, matPolymer));
    buckleMesh.position.set(0, buckleY, 0);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.bodyW * 0.46], [0.009 * S, -L.bodyW * 0.46],
        [0.011 * S, -L.bodyW * 0.38], [0.011 * S, L.bodyW * 0.38],
        [0.009 * S, L.bodyW * 0.46], [0, L.bodyW * 0.46]
    ], 12));
    const barMesh = makeMesh('buckle_friction_bar', barGeo, matMetal);
    barMesh.rotation.z = Math.PI * 0.5;
    barMesh.position.set(0, buckleY + 0.002 * S, 0.004 * S);
    animGroup.add(barMesh);
    barGeo.dispose();

    const archPts = [
        [0, L.bodyH - 0.018 * S, -L.bodyD * 0.24],
        [0, L.bodyH + 0.022 * S, -L.bodyD * 0.20],
        [0, L.bodyH + 0.040 * S, 0],
        [0, L.bodyH + 0.022 * S, L.bodyD * 0.20],
        [0, L.bodyH - 0.018 * S, L.bodyD * 0.24]
    ];
    const archGeo = makeTaperedTube(archPts, L.bodyW * 0.36, 12, 8, { profile: 'strap', aspect: 0.16, normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('webbing_top_arch', archGeo, matWebbing));
    archGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const tx = (-0.30 + i * 0.20) * L.bodyW;
        const toothGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.2);
        const tooth = makeMesh(`buckle_tooth_${i + 1}`, toothGeo, matMetal);
        tooth.position.set(tx, buckleY + 0.026 * S, 0.006 * S);
        animGroup.add(tooth);
        toothGeo.dispose();
    }

    // 3. Front Stabilization Plate
    const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.plateW, L.plateH, L.plateD, 0.014 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' }
    ));
    const plateMesh = markNamedPart(makeMesh('stab_plate_base', plateGeo, matPolymer));
    plateMesh.position.set(0, L.bodyH * 0.54, plateZ);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribGeo = makeRoundedBox(L.plateW * 0.76, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const rib = makeMesh(`stab_plate_rib_${i + 1}`, ribGeo, matPolymer);
        rib.position.set(0, L.bodyH * (0.24 + i * 0.055), plateFrontZ + 0.002 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // 4. Windlass Retention C-Clip & TIME Security Strap
    const clipBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.88, 0.072 * S, 0.016 * S, 0.005 * S, 2, 2.3));
    const clipBack = markNamedPart(makeMesh('cclip_backplate', clipBackGeo, matPolymer));
    clipBack.position.set(0, clipY, plateFrontZ + 0.004 * S);
    animGroup.add(clipBack);
    clipBackGeo.dispose();

    const hornPts = [
        [-0.004 * S, -0.032 * S],
        [0.036 * S, -0.028 * S],
        [0.044 * S, -0.012 * S],
        [0.042 * S, 0.024 * S],
        [0.030 * S, 0.034 * S],
        [-0.004 * S, 0.032 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.016 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const horn = markNamedPart(makeMesh(`cclip_horn_${sgn < 0 ? 'r' : 'l'}`, hornGeo, matPolymer));
        horn.position.set(sgn * L.clipSpanX, clipY, plateFrontZ + 0.006 * S);
        animGroup.add(horn);
    }
    hornGeo.dispose();

    const timeStrapGeo = makeRoundedBox(L.plateW * 0.96, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.3);
    const timeStrapMesh = markNamedPart(makeMesh('time_strap_body', timeStrapGeo, matTimeStrap));
    timeStrapMesh.position.set(0, clipY + 0.004 * S, plateFrontZ + 0.052 * S);
    animGroup.add(timeStrapMesh);
    timeStrapGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tabGeo = makeRoundedBox(0.014 * S, 0.040 * S, 0.032 * S, 0.004 * S, 1, 2.2);
        const tab = makeMesh(`time_strap_tab_${sgn < 0 ? 'r' : 'l'}`, tabGeo, matTimeStrap);
        tab.position.set(sgn * (L.plateW * 0.45), clipY + 0.004 * S, plateFrontZ + 0.038 * S);
        animGroup.add(tab);
        tabGeo.dispose();
    }

    mountSurfaceDecal('time_strap_decal', timeStrapMesh, decalTimeMat, [L.plateW * 0.86, 0.035 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Articulated Windlass Torsion Rod (windlass_pivot)
    const windlassPivot = mountPivotAtLocal('windlass_pivot', animGroup, [0, windlassY, windlassZ], {
        role: 'windlass_rod', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const windlassOffset = makeOffsetGroup(windlassPivot, 'windlass_offset', { rot: [0, 0, 0.055] });

    const halfRod = L.rodLen * 0.5;
    const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfRod], [L.rRod * 0.72, -halfRod], [L.rRod * 1.18, -halfRod + 0.016 * S],
        [L.rRod * 1.18, -halfRod + 0.038 * S], [L.rRod * 0.94, -halfRod + 0.048 * S],
        [L.rRod * 0.86, -0.022 * S], [L.rRod * 0.78, 0], [L.rRod * 0.86, 0.022 * S],
        [L.rRod * 0.94, halfRod - 0.048 * S], [L.rRod * 1.18, halfRod - 0.038 * S],
        [L.rRod * 1.18, halfRod - 0.016 * S], [L.rRod * 0.72, halfRod], [0, halfRod]
    ], 16));
    windlassOffset.add(markNamedPart(makeMesh('windlass_rod_shaft', rodGeo, matMetal)));
    rodGeo.dispose();

    const bandPts = [
        [0, 0, -0.032 * S],
        [0, 0.014 * S, -0.010 * S],
        [0, 0.015 * S, 0.012 * S],
        [0, -0.015 * S, 0.012 * S],
        [0, -0.014 * S, -0.010 * S],
        [0, 0, -0.032 * S]
    ];
    const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1] });
    windlassOffset.add(makeMesh('windlass_center_band', bandGeo, matWebbing));
    bandGeo.dispose();

    for (const [ci, cy] of [-0.62, -0.34, 0.34, 0.62].entries()) {
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRod * 0.84, cy * halfRod - 0.007 * S],
            [L.rRod * 1.12, cy * halfRod - 0.005 * S],
            [L.rRod * 1.12, cy * halfRod + 0.005 * S],
            [L.rRod * 0.84, cy * halfRod + 0.007 * S]
        ], 14));
        windlassOffset.add(makeMesh(`windlass_grip_collar_${ci + 1}`, colGeo, matMetal));
        colGeo.dispose();
    }

    // 6. High-Vis Red Quick-Pull Tip Tab
    const tabShapePts = [
        [-0.006 * S, -0.022 * S],
        [0.036 * S, -0.020 * S],
        [0.048 * S, -0.006 * S],
        [0.048 * S, 0.006 * S],
        [0.036 * S, 0.020 * S],
        [-0.006 * S, 0.022 * S]
    ];
    const redTabGeo = makeBeveledExtrude(tabShapePts, 0.010 * S, 0.0025 * S, {
        axis: 'z', cornerRadius: 0.005 * S, cornerSegments: 2, bevelSegments: 2
    });
    const redTab = markNamedPart(makeMesh('red_pull_tab', redTabGeo, matRedTab));
    redTab.position.set(L.bodyW * 0.42, L.holsterH + 0.044 * S, plateZ - 0.004 * S);
    redTab.rotation.set(0, -0.26, -0.18);
    animGroup.add(redTab);
    redTabGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const rGeo = makeRoundedBox(0.004 * S, 0.028 * S, 0.013 * S, 0.0015 * S, 1, 2.2);
        const rMesh = makeMesh(`red_tab_ridge_${i + 1}`, rGeo, matRedTab);
        rMesh.position.set((0.012 + i * 0.010) * S, 0, 0);
        redTab.add(rMesh);
        rGeo.dispose();
    }

    // 7. Optional MOLLE Rigid Polymer Holster & Rear PALS Straps
    if (hasMolleHolder) {
        const holBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(holsterW, L.holsterWall * 1.4, holsterD, 0.006 * S, 2, 2.3));
        const holBot = makeMesh('molle_cradle_bottom', holBotGeo, matHolster);
        holBot.position.set(0, L.holsterWall * 0.7, 0);
        animGroup.add(holBot);
        holBotGeo.dispose();

        const holFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(holsterW, L.holsterH, L.holsterWall, 0.005 * S, 2, 2.3));
        const holFront = markNamedPart(makeMesh('molle_cradle_front', holFrontGeo, matHolster));
        holFront.position.set(0, L.holsterH * 0.5, holsterD * 0.5 - L.holsterWall * 0.5);
        animGroup.add(holFront);
        holFrontGeo.dispose();

        const holBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(holsterW, L.holsterH * 1.18, L.holsterWall, 0.005 * S, 2, 2.3));
        const holBack = markNamedPart(makeMesh('molle_cradle_back', holBackGeo, matHolster));
        holBack.position.set(0, L.holsterH * 0.59, -holsterD * 0.5 + L.holsterWall * 0.5);
        animGroup.add(holBack);
        holBackGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.holsterWall, L.holsterH * 0.96, holsterD - L.holsterWall * 1.2, 0.005 * S, 2, 2.3));
            const side = makeMesh(`molle_cradle_side_${sgn < 0 ? 'r' : 'l'}`, sideGeo, matHolster);
            side.position.set(sgn * (holsterW * 0.5 - L.holsterWall * 0.5), L.holsterH * 0.48, 0);
            animGroup.add(side);
            sideGeo.dispose();
        }

        const crossZ = holsterD * 0.5 + 0.004 * S;
        const crossY = L.holsterH * 0.62;
        const crossHGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const crossH = makeMesh('med_cross_h', crossHGeo, matRedTab);
        crossH.position.set(0, crossY, crossZ);
        animGroup.add(crossH);
        crossHGeo.dispose();

        const crossVGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.011 * S, 0.003 * S, 1, 2.2);
        const crossV = makeMesh('med_cross_v', crossVGeo, matRedTab);
        crossV.position.set(0, crossY, crossZ);
        animGroup.add(crossV);
        crossVGeo.dispose();

        mountSurfaceDecal('molle_stencil_decal', holFront, decalStencilMat, [holsterW * 0.72, 0.026 * S], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -L.holsterH * 0.30], conformToSurface: 'auto'
        });

        const snapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSnap, 0], [L.rSnap * 0.96, 0.006 * S], [L.rSnap * 0.62, 0.009 * S], [0, 0.009 * S]
        ], 12));
        for (const [si, sgn] of [-1, 1].entries()) {
            const sx = sgn * (holsterW * 0.25);
            const strapGeo = makeRoundedBox(0.032 * S, L.holsterH * 1.12, 0.012 * S, 0.004 * S, 2, 2.3);
            const strap = makeMesh(`molle_pals_strap_${sgn < 0 ? 'r' : 'l'}`, strapGeo, matWebbing);
            strap.position.set(sx, L.holsterH * 0.58, -holsterD * 0.5 - 0.004 * S);
            animGroup.add(strap);
            strapGeo.dispose();

            for (const [ri, sy] of [0.24, 0.88].entries()) {
                const snap = makeMesh(`molle_snap_${si * 2 + ri + 1}`, snapGeo, matMetal);
                snap.rotation.x = -Math.PI * 0.5;
                snap.position.set(sx, L.holsterH * sy, -holsterD * 0.5 - 0.009 * S);
                animGroup.add(snap);
            }
        }
        snapGeo.dispose();
    }

    // 8. Side Trauma Marker & Localized Status Beacon (core_pivot)
    const sideAttachX = (hasMolleHolder ? holsterW * 0.5 : L.bodyW * 0.5) - 0.004 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [
        hasTraumaMarker ? -(sideAttachX + L.rBeacon + 0.006 * S) : 0,
        hasTraumaMarker ? L.bodyH * 0.44 : buckleY + 0.022 * S,
        hasTraumaMarker ? 0 : L.bodyD * 0.32
    ], { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'] });

    if (hasTraumaMarker) {
        const markerX = sideAttachX + L.rMarker + 0.006 * S;
        const markerY = L.bodyH * 0.48;

        for (const [li, ly] of [markerY - 0.048 * S, markerY + 0.036 * S].entries()) {
            const loopGeo = makeRoundedBox(L.rMarker * 2.4 + 0.012 * S, 0.024 * S, L.rMarker * 2.4, 0.006 * S, 2, 2.3);
            const loop = makeMesh(`marker_elastic_loop_${li + 1}`, loopGeo, matWebbing);
            loop.position.set(sideAttachX + L.rMarker * 0.8, ly, 0);
            animGroup.add(loop);
            loopGeo.dispose();
        }

        const halfM = L.markerLen * 0.5;
        const mBarrelGeo = makeLatheProfile([
            [0, -halfM], [L.rMarker * 0.72, -halfM], [L.rMarker, -halfM + 0.016 * S],
            [L.rMarker, halfM * 0.36], [L.rMarker * 0.85, halfM * 0.36], [0, halfM * 0.36]
        ], 14);
        const mBarrel = markNamedPart(makeMesh('trauma_marker_barrel', mBarrelGeo, matMarkerBody));
        mBarrel.position.set(markerX, markerY, 0);
        animGroup.add(mBarrel);
        mBarrelGeo.dispose();

        const mCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, halfM * 0.34], [L.rMarker * 1.12, halfM * 0.34],
            [L.rMarker * 1.08, halfM - 0.010 * S], [L.rMarker * 0.72, halfM], [0, halfM]
        ], 14));
        const mCap = makeMesh('trauma_marker_cap', mCapGeo, matRedTab);
        mCap.position.set(markerX, markerY, 0);
        animGroup.add(mCap);
        mCapGeo.dispose();

        const mClipGeo = makeRoundedBox(0.005 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        const mClip = makeMesh('trauma_marker_clip', mClipGeo, matMetal);
        mClip.position.set(markerX + L.rMarker * 1.14, markerY + halfM * 0.54, 0);
        animGroup.add(mClip);
        mClipGeo.dispose();

        const bLoopGeo = makeRoundedBox(L.rBeacon * 2.4 + 0.012 * S, 0.026 * S, L.rBeacon * 2.4, 0.006 * S, 2, 2.3);
        const bLoop = makeMesh('beacon_elastic_loop', bLoopGeo, matWebbing);
        bLoop.position.set(-(sideAttachX + L.rBeacon * 0.8), L.bodyH * 0.44, 0);
        animGroup.add(bLoop);
        bLoopGeo.dispose();

        const halfB = L.beaconLen * 0.5;
        const bCoreGeo = makeLatheProfile([
            [0, -halfB * 0.72], [L.rBeacon * 0.68, -halfB * 0.72],
            [L.rBeacon * 0.68, halfB * 0.72], [0, halfB * 0.72]
        ], 12);
        corePivot.add(markNamedPart(makeMesh('beacon_emissive_core', bCoreGeo, matBeaconCore, false)));
        bCoreGeo.dispose();

        const bSleeveGeo = makeLatheProfile([
            [0, -halfB * 0.78], [L.rBeacon, -halfB * 0.78],
            [L.rBeacon, halfB * 0.78], [0, halfB * 0.78]
        ], 14);
        corePivot.add(makeMesh('beacon_glass_sleeve', bSleeveGeo, matBeaconGlass, false));
        bSleeveGeo.dispose();

        const bCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.06, 0.018 * S], [L.rBeacon * 0.70, 0.022 * S], [0, 0.022 * S]
        ], 12));
        const bCapTop = makeMesh('beacon_cap_top', bCapGeo, matPolymer);
        bCapTop.position.set(0, halfB * 0.74, 0);
        corePivot.add(bCapTop);
        const bCapBot = makeMesh('beacon_cap_bot', bCapGeo, matPolymer);
        bCapBot.rotation.x = Math.PI;
        bCapBot.position.set(0, -halfB * 0.74, 0);
        corePivot.add(bCapBot);
        bCapGeo.dispose();
    } else {
        const pipGeo = makeRoundedBox(0.028 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        corePivot.add(markNamedPart(makeMesh('buckle_status_pip', pipGeo, matBeaconCore, false)));
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tourniquet_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}