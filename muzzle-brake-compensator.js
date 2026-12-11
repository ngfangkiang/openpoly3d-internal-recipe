// Asset: muzzle_brake_compensator | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi tactical hardware
export const meta = {
    id: 'muzzle_brake_compensator',
    name: 'Muzzle Brake Compensator',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'muzzle_device'],
    sceneTags: ['muzzle_brake', 'compensator', 'tactical', 'attachment', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chamberCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3', '4'] },
        hasQuickDetachCollar: { type: 'boolean', group: 'structure', default: true },
        bodyLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Tri-Chamber Brake', values: { rarity: 'epic', accentColor: '', chamberCount: '3', hasQuickDetachCollar: true, bodyLength: 0.42, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Micro Compensator', values: { rarity: 'rare', accentColor: '', chamberCount: '2', hasQuickDetachCollar: false, bodyLength: 0.32, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad-Baffle Brake', values: { rarity: 'legendary', accentColor: '', chamberCount: '4', hasQuickDetachCollar: true, bodyLength: 0.54, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Thermal-Vent Night Mode', values: { rarity: 'epic', accentColor: '#00E5FF', chamberCount: '3', hasQuickDetachCollar: true, bodyLength: 0.44, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Competition Brake', values: { rarity: 'legendary', accentColor: '#FF9E2C', chamberCount: '4', hasQuickDetachCollar: false, bodyLength: 0.46, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_suppressor_module', 'reflex_holo_optic_sight', 'extended_magazine_pickup', 'angled_foregrip_mod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chamberCount = pick(String(options.chamberCount ?? '3'), ['2', '3', '4'], '3');
    const hasQuickDetachCollar = options.hasQuickDetachCollar !== undefined ? Boolean(options.hasQuickDetachCollar) : true;
    const bodyLength = clamp(options.bodyLength, 0.32, 0.54, 0.42);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, chamberCount, hasQuickDetachCollar, bodyLength, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#8E9AA8', trim: '#5E6A78', core: '#2E343E', grip: '#3A3F47', glow: '#2F81F7' },
        epic: { body: '#667282', trim: '#D4A24C', core: '#282E38', grip: '#323740', glow: '#00E5FF' },
        legendary: { body: '#4A525E', trim: '#E0AE4C', core: '#22262E', grip: '#4A3628', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const chambers = Number(chamberCount);

    const L = strictLayout({
        S,
        chambers,
        totalLen: bodyLength * S,
        bodyW: 0.148 * S,
        bodyH: 0.142 * S,
        cy: 0.079 * S,
        rearZ: -bodyLength * S * 0.5,
        frontZ: bodyLength * S * 0.5,
        rearBlockLen: bodyLength * S * 0.28,
        crownLen: bodyLength * S * 0.14,
        chamberZoneLen: bodyLength * S * 0.58,
        rBore: 0.024 * S,
        rCore: 0.042 * S,
        rRear: 0.056 * S,
        rCrown: 0.058 * S,
        rPort: 0.016 * S,
        rBolt: 0.0085 * S
    });

    const matBody = makeMat('mat_brake_body', 'metal_hardware', {
        color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_brake_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_brake_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_brake_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matEmissive = makeMat('mat_brake_thermal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brake_body) matByName.mat_brake_body.color.set(p.body);
        if (matByName.mat_brake_trim) matByName.mat_brake_trim.color.set(p.trim);
        if (matByName.mat_brake_core) matByName.mat_brake_core.color.set(p.core);
        if (matByName.mat_brake_grip) matByName.mat_brake_grip.color.set(p.grip);
        if (matByName.mat_brake_thermal) {
            matByName.mat_brake_thermal.color.set(g);
            setDayEmissive(matByName.mat_brake_thermal, g, 0.30);
            setNightEmissive(matByName.mat_brake_thermal, g, 1.45);
        }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearZ + 0.024 * S],
        [L.rBore * 0.86, L.rearZ + 0.024 * S],
        [L.rBore * 0.86, L.rearZ],
        [L.rRear * 0.82, L.rearZ],
        [L.rRear * 0.88, L.rearZ + 0.012 * S],
        [L.rRear * 0.88, L.rearZ + L.rearBlockLen * 0.45],
        [L.rCore, L.rearZ + L.rearBlockLen * 0.55],
        [L.rCore, L.frontZ - L.crownLen * 0.45],
        [L.rCrown * 0.86, L.frontZ - L.crownLen * 0.12],
        [L.rCrown * 0.80, L.frontZ],
        [L.rBore, L.frontZ],
        [L.rBore, L.frontZ - 0.036 * S],
        [0, L.frontZ - 0.036 * S]
    ], 18));
    const coreMesh = markNamedPart(makeMesh('brake_inner_bore_core', coreGeo, matCore));
    coreMesh.position.set(0, L.cy, 0);
    coreMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const rearHousingLen = L.rearBlockLen * 0.62;
    const rearHousingZ = L.rearZ + L.rearBlockLen - rearHousingLen * 0.5;
    const rearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 0.88, L.bodyH * 0.90, rearHousingLen, 0.014 * S, 2, 2.5
    ));
    const rearHousing = markNamedPart(makeMesh('brake_rear_housing', rearHousingGeo, matBody));
    rearHousing.position.set(0, L.cy, rearHousingZ);
    animGroup.add(rearHousing);
    rearHousingGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rRear * 1.12, Math.sin(a) * L.rRear * 1.12]);
    }
    const wrenchNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.026 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const wrenchNut = markNamedPart(makeMesh('brake_rear_wrench_nut', wrenchNutGeo, matTrim));
    wrenchNut.position.set(0, L.cy, L.rearZ + L.rearBlockLen * 0.26);
    animGroup.add(wrenchNut);
    wrenchNutGeo.dispose();

    const threadGeo = new THREE.TorusGeometry(L.rRear * 0.88, 0.0045 * S, 6, 16);
    for (let i = 0; i < 3; i++) {
        const th = makeMesh(`brake_rear_thread_${i + 1}`, threadGeo, matTrim);
        th.position.set(0, L.cy, L.rearZ + (0.012 + i * 0.011) * S);
        animGroup.add(th);
    }
    threadGeo.dispose();

    const zoneStartZ = L.rearZ + L.rearBlockLen;
    const zoneEndZ = L.frontZ - L.crownLen;
    const spineLen = L.chamberZoneLen + 0.022 * S;
    const spineMidZ = (zoneStartZ + zoneEndZ) * 0.5;

    const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 0.62, 0.028 * S, spineLen, 0.008 * S, 2, 2.5
    ));
    const topSpine = markNamedPart(makeMesh('brake_top_spine', topSpineGeo, matBody));
    topSpine.position.set(0, L.cy + L.bodyH * 0.5 - 0.005 * S, spineMidZ);
    animGroup.add(topSpine);
    topSpineGeo.dispose();

    const botKeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 0.72, 0.030 * S, spineLen + rearHousingLen * 0.55, 0.008 * S, 2, 2.5
    ));
    const botKeel = markNamedPart(makeMesh('brake_bottom_keel', botKeelGeo, matBody));
    botKeel.position.set(0, L.cy - L.bodyH * 0.5 + 0.006 * S, spineMidZ - rearHousingLen * 0.22);
    animGroup.add(botKeel);
    botKeelGeo.dispose();

    const bw = L.bodyW * 0.5;
    const bh = L.bodyH * 0.5;
    const cut = 0.024 * S;
    const bafflePts = [
        [-bw + cut, -bh], [bw - cut, -bh], [bw, -bh + cut], [bw, bh - cut],
        [bw - cut, bh], [-bw + cut, bh], [-bw, bh - cut], [-bw, -bh + cut]
    ];
    const baffleThick = Math.min(0.024 * S, (L.chamberZoneLen / (L.chambers * 2.6)));
    const baffleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bafflePts, baffleThick, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);

    const stepZ = L.chamberZoneLen / L.chambers;
    for (let i = 0; i <= L.chambers; i++) {
        const bz = zoneStartZ + i * stepZ;
        const bMesh = markNamedPart(makeMesh(`brake_baffle_${i + 1}`, baffleGeo, matBody));
        bMesh.position.set(0, L.cy, bz);
        animGroup.add(bMesh);
    }
    baffleGeo.dispose();

    const gapLen = Math.max(0.028 * S, stepZ - baffleThick * 1.06);
    const pocketGeoL = makeRecessedPanel(0.024 * S, L.bodyH * 0.54, gapLen * 0.86, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '+x' });
    const pocketGeoR = makeRecessedPanel(0.024 * S, L.bodyH * 0.54, gapLen * 0.86, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '-x' });
    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.42, 0.009 * S, 0.003 * S, 1, 2.4));
    const portCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPort * 0.72, 0], [L.rPort * 1.28, 0], [L.rPort * 1.18, 0.012 * S],
        [L.rPort * 0.72, 0.012 * S], [L.rPort * 0.72, 0.004 * S], [0, 0.004 * S]
    ], 12));
    const portWellGeo = new THREE.CylinderGeometry(L.rPort * 0.68, L.rPort * 0.62, 0.010 * S, 10);

    for (let i = 0; i < L.chambers; i++) {
        const midZ = zoneStartZ + (i + 0.5) * stepZ;

        const pL = makeMesh(`brake_port_cavity_l_${i + 1}`, pocketGeoL, matCore);
        pL.position.set(L.rCore + 0.004 * S, L.cy, midZ);
        animGroup.add(pL);

        const pR = makeMesh(`brake_port_cavity_r_${i + 1}`, pocketGeoR, matCore);
        pR.position.set(-(L.rCore + 0.004 * S), L.cy, midZ);
        animGroup.add(pR);

        for (const sx of [-1, 1]) {
            const vane = makeMesh(`brake_vane_${sx > 0 ? 'l' : 'r'}_${i + 1}`, vaneGeo, matTrim);
            vane.position.set(sx * (L.rCore + 0.018 * S), L.cy, midZ);
            vane.rotation.y = sx * 0.34;
            animGroup.add(vane);
        }

        const topPort = makeMesh(`brake_top_port_${i + 1}`, portCollarGeo, matTrim);
        topPort.position.set(0, L.cy + L.bodyH * 0.5 + 0.006 * S, midZ);
        animGroup.add(topPort);

        const topWell = makeMesh(`brake_top_port_well_${i + 1}`, portWellGeo, matCore);
        topWell.position.set(0, L.cy + L.bodyH * 0.5 + 0.010 * S, midZ);
        animGroup.add(topWell);
    }
    pocketGeoL.dispose();
    pocketGeoR.dispose();
    vaneGeo.dispose();
    portCollarGeo.dispose();
    portWellGeo.dispose();

    const crownPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        crownPts.push([Math.cos(a) * L.rCrown, Math.sin(a) * L.rCrown]);
    }
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.crownLen * 0.65, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const crownMesh = markNamedPart(makeMesh('brake_muzzle_crown', crownGeo, matTrim));
    crownMesh.position.set(0, L.cy, L.frontZ - L.crownLen * 0.55);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.crownLen * 0.55, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const tooth = makeMesh(`brake_crown_tooth_${i + 1}`, toothGeo, matBody);
        tooth.position.set(
            Math.cos(a) * (L.rCrown * 0.72),
            L.cy + Math.sin(a) * (L.rCrown * 0.72),
            L.frontZ - L.crownLen * 0.18
        );
        tooth.rotation.z = a;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.chamberZoneLen + 0.016 * S, 0.005 * S, 1, 2.4));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`brake_side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matCore);
        rail.position.set(sx * (bw - 0.004 * S), L.cy - L.bodyH * 0.24, spineMidZ);
        animGroup.add(rail);

        for (const [bi, bz] of [zoneStartZ, zoneEndZ].entries()) {
            const bolt = makeMesh(`brake_bolt_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, boltGeo, matTrim);
            bolt.position.set(sx * (bw + 0.002 * S), L.cy - L.bodyH * 0.24, bz);
            bolt.rotation.z = Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    railGeo.dispose();
    boltGeo.dispose();

    const thermalBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, rearHousingLen * 0.56, 0.004 * S, 1, 2.4));
    const thermalBezel = makeMesh('brake_thermal_bezel', thermalBezelGeo, matCore);
    thermalBezel.position.set(0, L.cy + L.bodyH * 0.45 + 0.005 * S, rearHousingZ);
    animGroup.add(thermalBezel);
    thermalBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cy + L.bodyH * 0.45 + 0.012 * S, rearHousingZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const thermalCoreGeo = makeRoundedBox(0.026 * S, 0.010 * S, rearHousingLen * 0.40, 0.003 * S, 1, 2.4);
    corePivot.add(makeMesh('brake_thermal_core', thermalCoreGeo, matEmissive, false));
    thermalCoreGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_brake_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 18, h - 60);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('COMP-IV', 64, 110, w - 92);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`CH-${chambers} // +Z FWD`, 64, 178, w - 92);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });

    mountSurfaceDecal('brake_decal_l', rearHousing, stencilMat, [rearHousingLen * 0.72, L.bodyH * 0.36], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('brake_decal_r', rearHousing, stencilMat, [rearHousingLen * 0.72, L.bodyH * 0.36], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasQuickDetachCollar) {
        const qdSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRear * 0.90, L.rearZ + 0.010 * S],
            [L.rRear * 1.24, L.rearZ + 0.014 * S],
            [L.rRear * 1.24, L.rearZ + L.rearBlockLen * 0.44],
            [L.rRear * 0.90, L.rearZ + L.rearBlockLen * 0.48]
        ], 16));
        const qdSleeve = markNamedPart(makeMesh('brake_qd_sleeve', qdSleeveGeo, matCore));
        qdSleeve.position.set(0, L.cy, 0);
        qdSleeve.rotation.x = Math.PI * 0.5;
        animGroup.add(qdSleeve);
        qdSleeveGeo.dispose();

        const gripBandGeo = makeLatheProfile([
            [L.rRear * 1.18, L.rearZ + 0.022 * S],
            [L.rRear * 1.32, L.rearZ + 0.026 * S],
            [L.rRear * 1.32, L.rearZ + L.rearBlockLen * 0.38],
            [L.rRear * 1.18, L.rearZ + L.rearBlockLen * 0.42]
        ], 16);
        const gripBand = markNamedPart(makeMesh('brake_qd_grip_band', gripBandGeo, matGrip));
        gripBand.position.set(0, L.cy, 0);
        gripBand.rotation.x = Math.PI * 0.5;
        animGroup.add(gripBand);
        gripBandGeo.dispose();

        const qdLatchPivot = markNamedPart(mountPivotAtLocal(
            'qd_latch_pivot', animGroup,
            [L.bodyW * 0.42, L.cy + 0.008 * S, L.rearZ + L.rearBlockLen * 0.36],
            { role: 'qd_latch', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 48] } }
        ));
        const qdLatchOffset = makeOffsetGroup(qdLatchPivot, 'qd_latch_offset', { rot: [0, 0.14, 0] });

        const latchArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, -0.016 * S], [0.056 * S, -0.012 * S],
            [0.062 * S, 0.014 * S], [-0.012 * S, 0.016 * S]
        ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
        const latchArm = makeMesh('brake_qd_latch_arm', latchArmGeo, matTrim);
        latchArm.position.set(0.010 * S, 0, -0.022 * S);
        qdLatchOffset.add(latchArm);
        latchArmGeo.dispose();

        const latchBtnGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.4);
        const latchBtn = makeMesh('brake_qd_latch_btn', latchBtnGeo, matGrip);
        latchBtn.position.set(0.018 * S, 0, -0.048 * S);
        qdLatchOffset.add(latchBtn);
        latchBtnGeo.dispose();

        const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.042 * S, 8);
        const pin = makeMesh('brake_qd_latch_pin', pinGeo, matBody);
        qdLatchPivot.add(pin);
        pinGeo.dispose();

        const indexLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.4));
        const indexLug = makeMesh('brake_index_lug', indexLugGeo, matTrim);
        indexLug.position.set(0, L.cy - L.rRear * 1.05, L.rearZ + L.rearBlockLen * 0.28);
        animGroup.add(indexLug);
        indexLugGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cy, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.cy, L.frontZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_muzzle_brake_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}