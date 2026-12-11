// Asset: tactical_barrel_silencer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (#4) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'tactical_barrel_silencer',
    name: 'Tactical Barrel Silencer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'muzzle_attachment', 'energy_core'],
    sceneTags: ['weapon', 'silencer', 'suppressor', 'tactical', 'scifi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'desert_fde', 'ranger_od', 'arctic_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        silencerLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        hasThermalWrap: { type: 'boolean', group: 'structure', default: true },
        hasTopRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SpecOps Carbon Suppressor', values: { finish: 'tactical_black', accentColor: '', silencerLength: 0.48, hasThermalWrap: true, hasTopRail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Titanium Can', values: { finish: 'arctic_titanium', accentColor: '', silencerLength: 0.36, hasThermalWrap: false, hasTopRail: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Marksman Suppressor', values: { finish: 'desert_fde', accentColor: '', silencerLength: 0.62, hasThermalWrap: true, hasTopRail: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Thermal Can', values: { finish: 'tactical_black', accentColor: '#00E5FF', silencerLength: 0.52, hasThermalWrap: true, hasTopRail: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fluted Recon Suppressor', values: { finish: 'ranger_od', accentColor: '#FF9E2C', silencerLength: 0.44, hasThermalWrap: false, hasTopRail: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'reflex_holo_optic', 'tactical_ammo_crate', 'cyber_specops_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeCogPoints, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_black', 'desert_fde', 'ranger_od', 'arctic_titanium'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const silencerLength = clamp(options.silencerLength, 0.36, 0.62, 0.48);
    const hasThermalWrap = options.hasThermalWrap !== undefined ? Boolean(options.hasThermalWrap) : true;
    const hasTopRail = options.hasTopRail !== undefined ? Boolean(options.hasTopRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, silencerLength, hasThermalWrap, hasTopRail, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        tactical_black: { body: '#3A414A', steel: '#8B96A4', core: '#242930', grip: '#2D323A', wrap: '#495057', brass: '#D4A24C', glow: '#00E5FF' },
        desert_fde: { body: '#9C8462', steel: '#7D848E', core: '#2B2824', grip: '#4A3F32', wrap: '#B69D74', brass: '#D4A24C', glow: '#FF9E2C' },
        ranger_od: { body: '#4C5E48', steel: '#84909C', core: '#262B26', grip: '#323832', wrap: '#627358', brass: '#C99846', glow: '#56E37A' },
        arctic_titanium: { body: '#B8C4D0', steel: '#6E7987', core: '#2C333D', grip: '#3A424D', wrap: '#D8E0E8', brass: '#D4A24C', glow: '#38BDF8' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalL = silencerLength * S;
    const chamberLen = Math.min(0.145 * S, totalL * 0.30);
    const qdZ = 0.018 * S;
    const chamberStartZ = 0.062 * S;
    const chamberEndZ = chamberStartZ + chamberLen;
    const frontCollarLen = 0.044 * S;
    const crownLen = 0.036 * S;
    const prongLen = 0.026 * S;
    const muzzleZ = totalL;
    const crownEndZ = muzzleZ - prongLen;
    const frontCollarZ = crownEndZ - crownLen - frontCollarLen;
    const tubeSpan = Math.max(0.08 * S, frontCollarZ - chamberEndZ + 0.028 * S);

    const L = strictLayout({
        S,
        totalL,
        qdZ,
        lockStroke: 0.016 * S,
        rRear: 0.026 * S,
        rCollar: 0.052 * S,
        chamberStartZ,
        chamberLen,
        chamberEndZ,
        chamberW: 0.098 * S,
        chamberH: 0.098 * S,
        rTube: 0.041 * S,
        rWrap: 0.049 * S,
        rCrown: 0.046 * S,
        rBore: 0.019 * S,
        tubeStartZ: chamberEndZ - 0.014 * S,
        tubeSpan,
        frontCollarZ,
        frontCollarLen,
        crownStartZ: crownEndZ - crownLen,
        crownLen,
        crownEndZ,
        prongLen,
        muzzleZ,
        coreX: 0.054 * S,
        coreY: 0.022 * S,
        coreZ: chamberStartZ + chamberLen * 0.28,
        railTopY: 0.098 * S * 0.5 + 0.024 * S,
        railCenterZ: chamberStartZ + chamberLen * 0.52
    });

    const matBody = makeMat('mat_sil_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.66,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_sil_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_sil_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_sil_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matWrap = makeMat('mat_sil_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_sil_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIndicator = makeMat('mat_sil_indicator', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sil_body) matByName.mat_sil_body.color.set(p.body);
        if (matByName.mat_sil_steel) matByName.mat_sil_steel.color.set(p.steel);
        if (matByName.mat_sil_core) matByName.mat_sil_core.color.set(p.core);
        if (matByName.mat_sil_grip) matByName.mat_sil_grip.color.set(p.grip);
        if (matByName.mat_sil_wrap) matByName.mat_sil_wrap.color.set(p.wrap);
        if (matByName.mat_sil_brass) matByName.mat_sil_brass.color.set(p.brass);
        if (matByName.mat_sil_indicator) {
            matByName.mat_sil_indicator.color.set(g);
            setDayEmissive(matByName.mat_sil_indicator, g, 0.25);
            setNightEmissive(matByName.mat_sil_indicator, g, 1.45);
        }
    });

    const rearThreadGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rRear * 0.72, -0.048 * S],
        [L.rRear * 0.88, -0.042 * S],
        [L.rRear * 0.88, -0.030 * S],
        [L.rRear, -0.026 * S],
        [L.rRear, -0.012 * S],
        [L.rRear * 1.18, -0.008 * S],
        [L.rRear * 1.18, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    const rearThread = markNamedPart(makeMesh('silencer_rear_thread', rearThreadGeo, matCore));
    rearThread.rotation.x = Math.PI * 0.5;
    animGroup.add(rearThread);
    rearThreadGeo.dispose();

    const rearFlangeGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rCollar * 0.86, 0.004 * S],
        [L.rCollar * 0.92, 0.014 * S],
        [L.rCollar * 0.92, 0.070 * S],
        [0, 0.070 * S]
    ], 16);
    const rearFlange = markNamedPart(makeMesh('silencer_rear_flange', rearFlangeGeo, matSteel));
    rearFlange.rotation.x = Math.PI * 0.5;
    animGroup.add(rearFlange);
    rearFlangeGeo.dispose();

    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, L.qdZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.lockStroke, 0] }, defaultOpenRatio: 0
    }));
    const qdOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const ratchetPts = makeCogPoints(12, L.rCollar * 1.10, L.rCollar * 0.94, 0.46);
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const ratchetMesh = markNamedPart(makeMesh('qd_ratchet_ring', ratchetGeo, matSteel));
    ratchetMesh.position.set(0, 0, 0.002 * S);
    qdOffset.add(ratchetMesh);
    ratchetGeo.dispose();

    const knurlGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rCollar * 1.02, 0.012 * S],
        [L.rCollar * 1.06, 0.018 * S],
        [L.rCollar * 1.06, 0.042 * S],
        [L.rCollar * 0.98, 0.048 * S],
        [0, 0.048 * S]
    ], 16);
    const knurlMesh = markNamedPart(makeMesh('qd_knurled_sleeve', knurlGeo, matGrip));
    knurlMesh.rotation.x = Math.PI * 0.5;
    qdOffset.add(knurlMesh);
    knurlGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.012 * S], [0.022 * S, -0.014 * S],
        [0.030 * S, 0.004 * S], [0.018 * S, 0.018 * S],
        [-0.014 * S, 0.014 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const latchMesh = markNamedPart(makeMesh('qd_latch_lever', latchGeo, matSteel));
    latchMesh.position.set(L.rCollar * 1.12, 0.002 * S, 0.020 * S);
    qdOffset.add(latchMesh);
    latchGeo.dispose();

    const detentGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const detentPin = makeMesh('qd_detent_pin', detentGeo, matBrass);
    detentPin.position.set(L.rCollar * 1.28, 0.004 * S, 0.026 * S);
    qdOffset.add(detentPin);
    detentGeo.dispose();

    const chamberCenterZ = L.chamberStartZ + L.chamberLen * 0.5;
    const chamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW, L.chamberH, L.chamberLen, 0.020 * S, 2, 2.55), 0.12);
    const blastChamber = markNamedPart(makeMesh('blast_chamber_body', chamberGeo, matBody));
    blastChamber.position.set(0, 0, chamberCenterZ);
    animGroup.add(blastChamber);
    chamberGeo.dispose();

    const recessSideLGeo = makeRecessedPanel(0.022 * S, 0.044 * S, L.chamberLen * 0.58, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' });
    const recessSideL = markNamedPart(makeMesh('blast_recess_r', recessSideLGeo, matCore));
    recessSideL.position.set(-(L.chamberW * 0.5 + 0.004 * S), 0, chamberCenterZ);
    animGroup.add(recessSideL);
    recessSideLGeo.dispose();

    const recessTopGeo = makeRecessedPanel(0.044 * S, 0.020 * S, L.chamberLen * 0.56, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
    const recessTop = makeMesh('blast_vent_top', recessTopGeo, matCore);
    recessTop.position.set(0, L.chamberH * 0.5 + 0.003 * S, chamberCenterZ);
    animGroup.add(recessTop);
    recessTopGeo.dispose();

    const recessBotGeo = makeRecessedPanel(0.044 * S, 0.020 * S, L.chamberLen * 0.56, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '-y' });
    const recessBot = makeMesh('blast_vent_bot', recessBotGeo, matCore);
    recessBot.position.set(0, -(L.chamberH * 0.5 + 0.003 * S), chamberCenterZ);
    animGroup.add(recessBot);
    recessBotGeo.dispose();

    const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, L.chamberLen * 0.62, 0.004 * S, 2, 2.4), 0.10);
    const idPlate = markNamedPart(makeMesh('silencer_id_plate', idPlateGeo, matCore));
    idPlate.position.set(L.chamberW * 0.5 + 0.003 * S, -0.012 * S, chamberCenterZ + 0.006 * S);
    animGroup.add(idPlate);
    idPlateGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_sil_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(24, 26, 22, h - 52);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('OP3D-MK7', 66, 98, w - 92);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('5.56 / 7.62 QD', 66, 152, w - 92);
        ctx2d.fillStyle = '#9AA6B2';
        ctx2d.font = '26px monospace';
        ctx2d.fillText('CAUTION: HOT', 66, 204, w - 92);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('silencer_spec_decal', idPlate, specDecalMat, [L.chamberLen * 0.54, 0.028 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const coreBezelGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.030 * S, 0.005 * S, 2, 2.4);
    const coreBezel = makeMesh('thermal_core_housing', coreBezelGeo, matSteel);
    coreBezel.position.set(L.coreX - 0.004 * S, L.coreY, L.coreZ);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.coreX + 0.004 * S, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    corePivot.add(makeMesh('thermal_core_crystal', coreGemGeo, matIndicator, false));
    coreGemGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4), 0.12);
    const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const fin = makeMesh(`blast_heat_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(Math.cos(ang) * (L.chamberW * 0.48), Math.sin(ang) * (L.chamberH * 0.48), L.chamberEndZ - 0.012 * S);
        fin.rotation.z = ang;
        animGroup.add(fin);

        const bolt = makeMesh(`chamber_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.chamberW * 0.47), Math.sin(ang) * (L.chamberH * 0.47), L.chamberStartZ + 0.016 * S);
        bolt.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(bolt);
    }
    finGeo.dispose();
    boltGeo.dispose();

    const tubeGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 1.08, 0],
        [L.rTube * 1.08, 0.016 * S],
        [L.rTube, 0.024 * S],
        [L.rTube, L.tubeSpan - 0.020 * S],
        [L.rTube * 1.06, L.tubeSpan - 0.010 * S],
        [L.rTube * 1.06, L.tubeSpan],
        [0, L.tubeSpan]
    ], 20);
    const baffleTube = markNamedPart(makeMesh('baffle_tube_main', tubeGeo, matBody));
    baffleTube.position.set(0, 0, L.tubeStartZ);
    baffleTube.rotation.x = Math.PI * 0.5;
    animGroup.add(baffleTube);
    tubeGeo.dispose();

    const weldRingGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 1.12, 0],
        [L.rTube * 1.15, 0.005 * S],
        [L.rTube * 1.15, 0.011 * S],
        [L.rTube * 1.12, 0.016 * S],
        [0, 0.016 * S]
    ], 18);
    for (let i = 0; i < 3; i++) {
        const frac = 0.22 + i * 0.28;
        const ring = makeMesh(`baffle_weld_ring_${i + 1}`, weldRingGeo, matSteel);
        ring.position.set(0, 0, L.tubeStartZ + L.tubeSpan * frac);
        ring.rotation.x = Math.PI * 0.5;
        animGroup.add(ring);
    }
    weldRingGeo.dispose();

    if (hasThermalWrap) {
        const wrapLen = Math.max(0.05 * S, L.tubeSpan - 0.044 * S);
        const wrapStartZ = L.tubeStartZ + (L.tubeSpan - wrapLen) * 0.5;
        const wrapGeo = makeLatheProfile([
            [0, 0],
            [L.rTube * 1.04, 0],
            [L.rWrap, 0.012 * S],
            [L.rWrap * 1.02, wrapLen * 0.5],
            [L.rWrap, wrapLen - 0.012 * S],
            [L.rTube * 1.04, wrapLen],
            [0, wrapLen]
        ], 20);
        const wrapMesh = markNamedPart(makeMesh('thermal_wrap_sleeve', wrapGeo, matWrap));
        wrapMesh.position.set(0, 0, wrapStartZ);
        wrapMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const strapGeo = makeLatheProfile([
            [0, 0],
            [L.rWrap * 1.08, 0],
            [L.rWrap * 1.13, 0.004 * S],
            [L.rWrap * 1.13, 0.014 * S],
            [L.rWrap * 1.08, 0.018 * S],
            [0, 0.018 * S]
        ], 18);
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.024 * S, 0.004 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 3; i++) {
            const sz = wrapStartZ + wrapLen * (0.18 + i * 0.32) - 0.009 * S;
            const strap = makeMesh(`thermal_strap_${i + 1}`, strapGeo, matGrip);
            strap.position.set(0, 0, sz);
            strap.rotation.x = Math.PI * 0.5;
            animGroup.add(strap);

            const buckle = makeMesh(`thermal_buckle_${i + 1}`, buckleGeo, matBrass);
            buckle.position.set(L.rWrap * 1.12, 0, sz + 0.009 * S);
            animGroup.add(buckle);
        }
        strapGeo.dispose();
        buckleGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.4), 0.10);
        const tab = makeMesh('thermal_cord_tab', tabGeo, matBrass);
        tab.position.set(-(L.rWrap * 1.06), 0.018 * S, wrapStartZ + wrapLen * 0.25);
        tab.rotation.z = 0.35;
        animGroup.add(tab);
        tabGeo.dispose();
    } else {
        const ribLen = Math.max(0.05 * S, L.tubeSpan - 0.048 * S);
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, ribLen, 0.004 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3);
            const rib = makeMesh(`fluted_cooling_rib_${i + 1}`, ribGeo, matSteel);
            rib.position.set(Math.cos(ang) * (L.rTube * 0.98), Math.sin(ang) * (L.rTube * 0.98), L.tubeStartZ + L.tubeSpan * 0.5);
            rib.rotation.z = ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    const frontCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 1.02, 0],
        [L.rCrown * 1.06, 0.012 * S],
        [L.rCrown * 1.06, L.frontCollarLen - 0.008 * S],
        [L.rCrown, L.frontCollarLen],
        [0, L.frontCollarLen]
    ], 20);
    const frontCollar = markNamedPart(makeMesh('front_collar_step', frontCollarGeo, matSteel));
    frontCollar.position.set(0, 0, L.frontCollarZ);
    frontCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(frontCollar);
    frontCollarGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rCrown * 0.98, 0],
        [L.rCrown * 0.94, L.crownLen * 0.65],
        [L.rCrown * 0.78, L.crownLen],
        [L.rBore, L.crownLen],
        [L.rBore, L.crownLen - 0.022 * S],
        [0, L.crownLen - 0.022 * S]
    ], 20);
    const muzzleCrown = markNamedPart(makeMesh('muzzle_crown_base', crownGeo, matCore));
    muzzleCrown.position.set(0, 0, L.crownStartZ);
    muzzleCrown.rotation.x = Math.PI * 0.5;
    animGroup.add(muzzleCrown);
    crownGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.013 * S, L.prongLen + 0.010 * S, 0.004 * S, 2, 2.4), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const rProng = L.rCrown * 0.68;
        const prong = makeMesh(`muzzle_prong_${i + 1}`, prongGeo, matSteel);
        prong.position.set(Math.cos(ang) * rProng, Math.sin(ang) * rProng, L.crownEndZ + (L.prongLen - 0.010 * S) * 0.5);
        prong.rotation.z = ang;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    if (hasTopRail) {
        const railLen = L.chamberLen * 0.92;
        const railSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.018 * S, railLen, 0.004 * S, 2, 2.5), 0.12);
        const railSpine = markNamedPart(makeMesh('top_rail_spine', railSpineGeo, matGrip));
        railSpine.position.set(0, L.chamberH * 0.5 + 0.012 * S, L.railCenterZ);
        animGroup.add(railSpine);
        railSpineGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 5; i++) {
            const lz = L.railCenterZ - railLen * 0.38 + i * (railLen * 0.19);
            const lug = makeMesh(`top_rail_lug_${i + 1}`, lugGeo, matSteel);
            lug.position.set(0, L.chamberH * 0.5 + 0.021 * S, lz);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const sightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4), 0.12);
        const sightBase = makeMesh('front_sight_hood', sightBaseGeo, matSteel);
        sightBase.position.set(0, L.rCrown + 0.008 * S, L.frontCollarZ + L.frontCollarLen * 0.5);
        animGroup.add(sightBase);
        sightBaseGeo.dispose();

        const sightDotGeo = makeFaceted(new THREE.OctahedronGeometry(0.005 * S, 0));
        const sightDot = makeMesh('front_sight_tritium', sightDotGeo, matIndicator, false);
        sightDot.position.set(0, L.rCrown + 0.019 * S, L.frontCollarZ + L.frontCollarLen * 0.5);
        animGroup.add(sightDot);
        sightDotGeo.dispose();

        addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_silencer_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}