// Asset: flash_hider_prongs | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical 3/4-prong flash hider muzzle attachment with clear +Z bore corridor,
// machined hex wrench flats, asymmetric QD latch, and optional ventilated heat shield.

export const meta = {
    id: 'flash_hider_prongs',
    name: 'Tactical Flash Hider Prongs',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged_mod', 'muzzle_attachment', 'energy_core'],
    sceneTags: ['weapon', 'attachment', 'muzzle', 'flash_hider', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_steel', options: ['tactical_steel', 'desert_fde', 'titanium_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prongLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        prongCount: { type: 'select', group: 'structure', default: '3', options: ['3', '4'] },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: '3-Prong Tactical', values: { finish: 'tactical_steel', accentColor: '', prongLength: 0.24, prongCount: '3', hasHeatShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Carbine', values: { finish: 'tactical_steel', accentColor: '', prongLength: 0.16, prongCount: '3', hasHeatShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Prong TiN', values: { finish: 'titanium_gold', accentColor: '', prongLength: 0.34, prongCount: '4', hasHeatShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Thermal Overheat', values: { finish: 'tactical_steel', accentColor: '#FF6B1A', prongLength: 0.26, prongCount: '3', hasHeatShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert 4-Prong', values: { finish: 'desert_fde', accentColor: '#00E5FF', prongLength: 0.28, prongCount: '4', hasHeatShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_suppressor_can', 'holo_reflex_optic', 'angled_foregrip_mod', 'scifi_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_steel', 'desert_fde', 'titanium_gold'], 'tactical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prongLength = clamp(options.prongLength, 0.16, 0.34, 0.24);
    const prongCountStr = pick(String(options.prongCount ?? '3'), ['3', '4'], '3');
    const prongCount = Number(prongCountStr);
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, prongLength, prongCount: prongCountStr, hasHeatShield, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        tactical_steel: { body: '#3A414A', prong: '#B8C4D0', grip: '#242930', brass: '#D4A24C', glow: '#FF7B29' },
        desert_fde: { body: '#9E8566', prong: '#58606B', grip: '#3A322B', brass: '#C99746', glow: '#00E5FF' },
        titanium_gold: { body: '#454C57', prong: '#D9AE54', grip: '#262B33', brass: '#E3C37A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        prongCount,
        hasHeatShield,
        rBore: 0.036 * S,
        rRearOuter: 0.064 * S,
        rNutOuter: 0.080 * S,
        rHex: 0.088 * S,
        rChamber: 0.078 * S,
        rCollarOuter: 0.092 * S,
        rProngInner: 0.046 * S,
        rProngOuter: 0.076 * S,
        rShield: 0.096 * S,
        rBolt: 0.011 * S,
        rearZ0: -0.055 * S,
        hexZ0: 0.028 * S,
        hexLen: 0.115 * S,
        chamberZ0: 0.143 * S,
        chamberLen: 0.108 * S,
        prongZ0: 0.242 * S,
        prongLen: prongLength * S,
        prongThickX: 0.026 * S,
        collarStroke: 0.032 * S,
        totalLen: (0.242 + prongLength) * S
    });

    const matBody = makeMat('mat_fh_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matProng = makeMat('mat_fh_prong', 'metal_hardware', {
        color: pal.prong, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_fh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_fh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_fh_thermal_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fh_body) matByName.mat_fh_body.color.set(p.body);
        if (matByName.mat_fh_prong) matByName.mat_fh_prong.color.set(p.prong);
        if (matByName.mat_fh_grip) matByName.mat_fh_grip.color.set(p.grip);
        if (matByName.mat_fh_brass) matByName.mat_fh_brass.color.set(p.brass);
        if (matByName.mat_fh_thermal_core) {
            matByName.mat_fh_thermal_core.color.set(g);
            setDayEmissive(matByName.mat_fh_thermal_core, g, 0.25);
            setNightEmissive(matByName.mat_fh_thermal_core, g, 1.45);
        }
    });

    const makeCircleLoop = (r, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const boreHole = makeCircleLoop(L.rBore, 16, true);

    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBore, L.rearZ0],
        [L.rRearOuter * 0.90, L.rearZ0],
        [L.rRearOuter, L.rearZ0 + 0.012 * S],
        [L.rRearOuter, 0.004 * S],
        [L.rRearOuter * 0.88, 0.012 * S],
        [L.rRearOuter * 0.88, 0.036 * S],
        [L.rBore, 0.036 * S],
        [L.rBore, L.rearZ0]
    ], 24));
    const rearCollar = markNamedPart(makeMesh('fh_rear_thread_collar', rearCollarGeo, matBody));
    rearCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBore + 0.004 * S, 0.008 * S],
        [L.rNutOuter * 0.94, 0.008 * S],
        [L.rNutOuter, 0.018 * S],
        [L.rNutOuter * 0.92, 0.032 * S],
        [L.rBore + 0.004 * S, 0.032 * S],
        [L.rBore + 0.004 * S, 0.008 * S]
    ], 24));
    const crushWasher = markNamedPart(makeMesh('fh_crush_washer', washerGeo, matBrass));
    crushWasher.rotation.x = Math.PI * 0.5;
    animGroup.add(crushWasher);
    washerGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i + 0.5) * (Math.PI / 3);
        hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }
    const hexBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.hexLen, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [boreHole]
    }), 0.14);
    const hexBase = markNamedPart(makeMesh('fh_hex_wrench_base', hexBaseGeo, matBody));
    hexBase.position.set(0, 0, L.hexZ0 + L.hexLen * 0.5);
    animGroup.add(hexBase);
    hexBaseGeo.dispose();

    const qdCollarPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, L.hexZ0 + 0.022 * S], {
        role: 'qd_collar_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.collarStroke, 0] }, defaultOpenRatio: 0
    }));
    const qdCollarOffset = makeOffsetGroup(qdCollarPivot, 'qd_collar_offset', [0, 0, 0], [0, 0, 0]);

    const knurlRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHex * 0.84, -0.022 * S],
        [L.rCollarOuter, -0.016 * S],
        [L.rCollarOuter, 0.016 * S],
        [L.rHex * 0.84, 0.022 * S],
        [L.rHex * 0.84, -0.022 * S]
    ], 24));
    const knurlRing = markNamedPart(makeMesh('fh_qd_knurl_collar', knurlRingGeo, matGrip));
    knurlRing.rotation.x = Math.PI * 0.5;
    qdCollarOffset.add(knurlRing);
    knurlRingGeo.dispose();

    const latchBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    const latchBlock = markNamedPart(makeMesh('fh_qd_latch_housing', latchBlockGeo, matGrip));
    latchBlock.position.set(L.rHex * 0.88, 0, 0.036 * S);
    qdCollarOffset.add(latchBlock);
    latchBlockGeo.dispose();

    const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.096 * S, 0.008 * S, 2, 2.5));
    const latchLever = markNamedPart(makeMesh('fh_qd_latch_lever', latchLeverGeo, matBrass));
    latchLever.position.set(L.rHex * 0.88 + 0.026 * S, 0.006 * S, 0.024 * S);
    latchLever.rotation.y = 0.14;
    qdCollarOffset.add(latchLever);
    latchLeverGeo.dispose();

    const latchThumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    const latchThumb = makeMesh('fh_qd_latch_thumb', latchThumbGeo, matProng);
    latchThumb.position.set(L.rHex * 0.88 + 0.034 * S, 0.008 * S, -0.018 * S);
    qdCollarOffset.add(latchThumb);
    latchThumbGeo.dispose();

    const latchPinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.066 * S, 8);
    const latchPin = makeMesh('fh_qd_latch_pin', latchPinGeo, matBrass);
    latchPin.position.set(L.rHex * 0.88 + 0.008 * S, 0, 0.058 * S);
    qdCollarOffset.add(latchPin);
    latchPinGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rChamber, Math.sin(a) * L.rChamber]);
    }
    const chamberGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.chamberLen, 0.010 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [boreHole]
    }), 0.14);
    const chamberMesh = markNamedPart(makeMesh('fh_expansion_chamber', chamberGeo, matBody));
    chamberMesh.position.set(0, 0, L.chamberZ0 + L.chamberLen * 0.5);
    animGroup.add(chamberMesh);
    chamberGeo.dispose();

    const finZOffsets = [0.020 * S, 0.054 * S, 0.088 * S];
    for (const [idx, zOff] of finZOffsets.entries()) {
        const rFin = L.rChamber + (idx === 1 ? 0.014 * S : 0.009 * S);
        const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rChamber * 0.84, -0.009 * S],
            [rFin, -0.006 * S],
            [rFin, 0.006 * S],
            [L.rChamber * 0.84, 0.009 * S],
            [L.rChamber * 0.84, -0.009 * S]
        ], 24));
        const finMesh = makeMesh(`fh_cooling_rib_${idx + 1}`, finGeo, idx === 1 ? matProng : matBody);
        finMesh.rotation.x = Math.PI * 0.5;
        finMesh.position.set(0, 0, L.chamberZ0 + zOff);
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    for (let i = 0; i < 6; i++) {
        const a = i * (Math.PI / 3);
        const bolt = makeMesh(`fh_collar_bolt_${i + 1}`, boltGeo, i % 2 === 0 ? matBrass : matProng);
        bolt.position.set(Math.cos(a) * (L.rHex * 0.82), Math.sin(a) * (L.rHex * 0.82), L.hexZ0 + L.hexLen - 0.012 * S);
        bolt.rotation.x = Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.chamberZ0 + L.chamberLen * 0.5], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const thermalRingGeo = makeLatheProfile([
        [L.rBore + 0.004 * S, -0.014 * S],
        [L.rChamber + 0.004 * S, -0.010 * S],
        [L.rChamber + 0.004 * S, 0.010 * S],
        [L.rBore + 0.004 * S, 0.014 * S],
        [L.rBore + 0.004 * S, -0.014 * S]
    ], 24);
    const thermalRing = markNamedPart(makeMesh('fh_thermal_baffle_core', thermalRingGeo, matCore, false));
    thermalRing.rotation.x = Math.PI * 0.5;
    corePivot.add(thermalRing);
    thermalRingGeo.dispose();

    const prongProfile = [
        [-0.022 * S, L.rProngInner],
        [L.prongLen * 0.34, L.rProngInner + 0.002 * S],
        [L.prongLen * 0.38, L.rProngInner + 0.007 * S],
        [L.prongLen * 0.66, L.rProngInner + 0.005 * S],
        [L.prongLen * 0.70, L.rProngInner + 0.010 * S],
        [L.prongLen, L.rProngInner + 0.008 * S],
        [L.prongLen, L.rProngOuter * 0.86],
        [L.prongLen * 0.82, L.rProngOuter * 0.94],
        [L.prongLen * 0.24, L.rProngOuter],
        [-0.022 * S, L.rProngOuter * 1.04]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongProfile, L.prongThickX, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prongThickX * 1.38, 0.028 * S, 0.052 * S, 0.007 * S, 2, 2.4));
    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prongThickX * 0.58, 0.012 * S, L.prongLen * 0.68, 0.004 * S, 2, 2.4));
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prongThickX * 1.12, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4));

    const prongPhase = L.prongCount === 3 ? Math.PI * 0.5 : Math.PI * 0.25;
    for (let i = 0; i < L.prongCount; i++) {
        const ang = prongPhase + (i / L.prongCount) * Math.PI * 2;
        const pGroup = makeGroup(`fh_prong_arm_${i + 1}`);
        pGroup.rotation.z = ang;

        const prongMesh = markNamedPart(makeMesh(`fh_prong_tine_${i + 1}`, prongGeo, matProng));
        prongMesh.position.set(0, 0, L.prongZ0);
        pGroup.add(prongMesh);

        const gusset = makeMesh(`fh_prong_gusset_${i + 1}`, gussetGeo, matBody);
        gusset.position.set(0, L.rProngOuter * 0.96, L.prongZ0 + 0.008 * S);
        pGroup.add(gusset);

        const rib = makeMesh(`fh_prong_spine_${i + 1}`, spineRibGeo, matBody);
        rib.position.set(0, L.rProngOuter * 0.96, L.prongZ0 + L.prongLen * 0.44);
        pGroup.add(rib);

        const tipCap = makeMesh(`fh_prong_tip_${i + 1}`, tipCapGeo, matBrass);
        tipCap.position.set(0, (L.rProngInner + L.rProngOuter) * 0.50, L.prongZ0 + L.prongLen - 0.010 * S);
        pGroup.add(tipCap);

        animGroup.add(pGroup);
    }
    prongGeo.dispose();
    gussetGeo.dispose();
    spineRibGeo.dispose();
    tipCapGeo.dispose();

    if (L.hasHeatShield) {
        const shieldRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rChamber + 0.004 * S, -0.012 * S],
            [L.rShield, -0.009 * S],
            [L.rShield, 0.009 * S],
            [L.rChamber + 0.004 * S, 0.012 * S],
            [L.rChamber + 0.004 * S, -0.012 * S]
        ], 24));
        const shieldRing = markNamedPart(makeMesh('fh_heat_shield_collar', shieldRingGeo, matGrip));
        shieldRing.rotation.x = Math.PI * 0.5;
        shieldRing.position.set(0, 0, L.prongZ0 + 0.018 * S);
        animGroup.add(shieldRing);
        shieldRingGeo.dispose();

        for (let i = 0; i < L.prongCount; i++) {
            const ang = prongPhase + ((i + 0.5) / L.prongCount) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `fh_shield_strut_${i + 1}`,
                [c * (L.rChamber * 0.96), s * (L.rChamber * 0.96), L.chamberZ0 + 0.016 * S],
                [c * (L.rShield * 0.94), s * (L.rShield * 0.94), L.prongZ0 + 0.018 * S],
                [0.010 * S, 0.010 * S],
                matProng,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const stencilMat = makeCanvasDecal('mat_fh_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(12, 24, w - 24, h - 48);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 30, w - 36, h - 60);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FH-556', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText(`${L.prongCount}P // QD-LOCK`, w * 0.5, h * 0.72, w - 64);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('fh_spec_stencil', hexBase, stencilMat, [L.hexLen * 0.72, L.rHex * 0.70], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.totalLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flash_hider_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}