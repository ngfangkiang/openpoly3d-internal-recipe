// Asset: tactical_scope_optic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-hero variable-zoom tactical scope optic with Picatinny cantilever mount,
// stepped knurled MRAD turrets, coated lenses, illuminated reticle core, and optional sunshade/flip-caps/reflex sight.

export const meta = {
    id: 'tactical_scope_optic',
    name: 'Tactical Scope Optic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment'],
    sceneTags: ['tactical', 'scope', 'optic', 'sniper', 'loot', 'pickup', 'scifi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasSunshadeAndCaps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marksman 8x Optic', values: { rarity: 'epic', accentColor: '', tubeLength: 1.0, hasSunshadeAndCaps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact CQB LPVO', values: { rarity: 'common', accentColor: '', tubeLength: 0.75, hasSunshadeAndCaps: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Long-Range Sniper Optic', values: { rarity: 'legendary', accentColor: '', tubeLength: 1.30, hasSunshadeAndCaps: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'NVG Thermal Sight', values: { rarity: 'epic', accentColor: '#00E5FF', tubeLength: 1.05, hasSunshadeAndCaps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Recon Scope', values: { rarity: 'rare', accentColor: '#FF9E2C', tubeLength: 0.90, hasSunshadeAndCaps: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_assault_rifle', 'tactical_suppressor_kit', 'military_ammo_crate', 'tactical_laser_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLength = clamp(options.tubeLength, 0.75, 1.30, 1.0);
    const hasSunshadeAndCaps = options.hasSunshadeAndCaps !== undefined ? Boolean(options.hasSunshadeAndCaps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, tubeLength, hasSunshadeAndCaps, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { body: '#454C56', hardware: '#9AA4B0', rubber: '#262A30', lensCoat: '#2A6B8F', accent: '#39D353' },
        rare: { body: '#4C5E48', hardware: '#B5C0CC', rubber: '#232824', lensCoat: '#2678A8', accent: '#00E5FF' },
        epic: { body: '#313742', hardware: '#C8A355', rubber: '#1F232A', lensCoat: '#3A58B8', accent: '#FF3B6B' },
        legendary: { body: '#B59465', hardware: '#D9AE4E', rubber: '#2C2620', lensCoat: '#1E8A78', accent: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        tubeLength,
        hasSunshadeAndCaps,
        tubeY: 0.142 * S,
        rTube: 0.040 * S,
        rOcular: 0.056 * S,
        rZoom: 0.050 * S,
        rObj: 0.070 * S,
        zRearEnd: -0.215 * S * tubeLength,
        zOcularFront: -0.135 * S * tubeLength,
        zZoomFront: -0.092 * S * tubeLength,
        zSaddleHalf: 0.044 * S,
        zBellStart: 0.085 * S * tubeLength,
        zObjFront: 0.215 * S * tubeLength,
        sunshadeLen: 0.072 * S,
        mountBaseW: 0.076 * S,
        mountBaseH: 0.032 * S,
        mountBaseL: 0.210 * S * Math.min(1.12, Math.max(0.88, tubeLength)),
        riserW: 0.054 * S,
        riserH: 0.058 * S,
        ringZ: 0.076 * S * Math.min(1.12, Math.max(0.88, tubeLength)),
        ringW: 0.034 * S,
        rRingOuter: 0.054 * S,
        saddleSize: 0.094 * S,
        rTurret: 0.029 * S,
        turretH: 0.040 * S
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_scope_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLensCoat = makeMat('mat_scope_lens_coat', 'metal_hardware', {
        color: pal.lensCoat, roughness: 0.10, metalness: 0.44, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
        color: '#9EE2FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_scope_emissive', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
        if (matByName.mat_scope_hardware) matByName.mat_scope_hardware.color.set(p.hardware);
        if (matByName.mat_scope_lens_coat) matByName.mat_scope_lens_coat.color.set(p.lensCoat);
        if (matByName.mat_scope_emissive) {
            matByName.mat_scope_emissive.color.set(aHex);
            setDayEmissive(matByName.mat_scope_emissive, aHex, 0.32);
            setNightEmissive(matByName.mat_scope_emissive, aHex, 1.45);
        }
    });

    // ---- 1. Picatinny Cantilever Rail Mount Base & Dual Scope Rings ----
    const mountGroup = makeGroup('scope_mount_assembly');
    animGroup.add(mountGroup);

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mountBaseW, L.mountBaseH, L.mountBaseL, 0.006 * S, 2, 2.45));
    const railBaseMesh = makeMesh('mount_rail_base', railBaseGeo, matBody);
    railBaseMesh.position.set(0, L.mountBaseH * 0.5, 0);
    mountGroup.add(markNamedPart(railBaseMesh));
    railBaseGeo.dispose();

    const clampSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.mountBaseH * 0.72, L.mountBaseL * 0.84, 0.004 * S, 2, 2.4));
    const clampSideMesh = makeMesh('mount_rail_clamp_plate', clampSideGeo, matHardware);
    clampSideMesh.position.set(-L.mountBaseW * 0.5 - 0.003 * S, L.mountBaseH * 0.52, 0);
    mountGroup.add(clampSideMesh);
    clampSideGeo.dispose();

    // Recessed weight-reduction cantilever riser bridge
    const riserGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.riserW, L.riserH, L.mountBaseL * 0.88, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' }
    ));
    const riserMesh = makeMesh('mount_cantilever_riser', riserGeo, matBody);
    riserMesh.position.set(0, L.mountBaseH + L.riserH * 0.5 - 0.008 * S, 0);
    mountGroup.add(markNamedPart(riserMesh));
    riserGeo.dispose();

    // Spec plate decal on +X outer face of cantilever riser
    const matSpecDecal = makeCanvasDecal('decal_scope_spec_mat', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('OP3D 8-32x56 MRAD', w * 0.5, h * 0.44, w - 40);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('FFP // ZERO-STOP', w * 0.5, h * 0.76, w - 40);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('decal_scope_spec', riserMesh, matSpecDecal, [L.mountBaseL * 0.56, L.riserH * 0.52], {
        face: '+x', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: mountGroup
    });

    // Asymmetric QD Throw Levers on -X side of Picatinny rail
    const qdLeverPts = [
        [0, -0.010 * S], [0.044 * S, -0.007 * S], [0.052 * S, 0.006 * S],
        [0.036 * S, 0.014 * S], [0, 0.010 * S]
    ];
    const qdLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(qdLeverPts, 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (const [idx, zPos] of [-L.ringZ * 0.78, L.ringZ * 0.78].entries()) {
        const lever = makeMesh(`mount_qd_lever_${idx + 1}`, qdLeverGeo, matHardware);
        lever.position.set(-L.mountBaseW * 0.5 - 0.012 * S, L.mountBaseH * 0.52, zPos);
        mountGroup.add(lever);
    }
    qdLeverGeo.dispose();

    // Twin Heavy Scope Rings + Top Half Clamps + 8 Hex Bolts
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTube * 0.94, -L.ringW * 0.5], [L.rRingOuter, -L.ringW * 0.44],
        [L.rRingOuter, L.ringW * 0.44], [L.rTube * 0.94, L.ringW * 0.5],
        [L.rTube * 0.94, -L.ringW * 0.5]
    ], lodSeg(20, 12)));
    const ringBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRingOuter * 1.65, 0.044 * S, L.ringW * 0.94, 0.005 * S, 2, 2.4));
    const clampEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRingOuter * 2.28, 0.022 * S, L.ringW * 0.92, 0.004 * S, 1, 2.4));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.009 * S], [0.005 * S, 0.011 * S], [0, 0.011 * S]
    ], 6);

    for (const [ri, zRing] of [-L.ringZ, L.ringZ].entries()) {
        const bridge = makeMesh(`mount_ring_pedestal_${ri + 1}`, ringBridgeGeo, matBody);
        bridge.position.set(0, L.mountBaseH + L.riserH - 0.006 * S, zRing);
        mountGroup.add(bridge);

        const ring = makeMesh(`mount_scope_ring_${ri + 1}`, ringGeo, matBody);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.tubeY, zRing);
        mountGroup.add(markNamedPart(ring));

        const ear = makeMesh(`mount_ring_clamp_ears_${ri + 1}`, clampEarGeo, matHardware);
        ear.position.set(0, L.tubeY, zRing);
        mountGroup.add(ear);

        for (const [si, sx] of [-1, 1].entries()) {
            const bolt = makeMesh(`mount_ring_bolt_${ri + 1}_${si + 1}`, boltGeo, matHardware);
            bolt.position.set(sx * L.rRingOuter * 0.96, L.tubeY + 0.009 * S, zRing);
            mountGroup.add(bolt);
        }
    }
    ringGeo.dispose();
    ringBridgeGeo.dispose();
    clampEarGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Main Variable-Zoom Scope Tube (Lathe along +Y rotated +90° X -> +Z) ----
    const tubeSeg = lodSeg(24, 14);
    const mainTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zRearEnd + 0.018 * S],
        [L.rOcular * 0.80, L.zRearEnd + 0.018 * S],
        [L.rOcular * 0.84, L.zRearEnd],
        [L.rOcular * 0.96, L.zRearEnd],
        [L.rOcular, L.zRearEnd + 0.010 * S],
        [L.rOcular, L.zOcularFront + 0.008 * S],
        [L.rTube * 1.08, L.zOcularFront],
        [L.rTube * 1.06, L.zZoomFront],
        [L.rTube, L.zZoomFront + 0.012 * S],
        [L.rTube, L.zBellStart],
        [L.rObj * 0.88, L.zBellStart + (L.zObjFront - L.zBellStart) * 0.42],
        [L.rObj, L.zBellStart + (L.zObjFront - L.zBellStart) * 0.56],
        [L.rObj, L.zObjFront - 0.008 * S],
        [L.rObj * 0.96, L.zObjFront],
        [L.rObj * 0.85, L.zObjFront],
        [L.rObj * 0.82, L.zObjFront - 0.022 * S],
        [0, L.zObjFront - 0.022 * S]
    ], tubeSeg));
    const mainTubeMesh = makeMesh('scope_main_tube', mainTubeGeo, matBody);
    mainTubeMesh.rotation.x = Math.PI * 0.5;
    mainTubeMesh.position.set(0, L.tubeY, 0);
    animGroup.add(markNamedPart(mainTubeMesh));
    mainTubeGeo.dispose();

    // Knurled Rear Diopter Collar & Power Magnification Zoom Ring
    const diopterGeo = makeLatheProfile([
        [L.rOcular * 0.96, L.zRearEnd + 0.006 * S],
        [L.rOcular * 1.09, L.zRearEnd + 0.010 * S],
        [L.rOcular * 1.09, L.zRearEnd + 0.036 * S],
        [L.rOcular * 0.96, L.zRearEnd + 0.040 * S],
        [L.rOcular * 0.96, L.zRearEnd + 0.006 * S]
    ], tubeSeg);
    const diopterMesh = makeMesh('scope_diopter_ring', diopterGeo, matRubber);
    diopterMesh.rotation.x = Math.PI * 0.5;
    diopterMesh.position.set(0, L.tubeY, 0);
    animGroup.add(diopterMesh);
    diopterGeo.dispose();

    const zoomRingGeo = makeLatheProfile([
        [L.rTube * 1.02, L.zOcularFront + 0.004 * S],
        [L.rZoom * 1.08, L.zOcularFront + 0.010 * S],
        [L.rZoom * 1.08, L.zZoomFront - 0.006 * S],
        [L.rTube * 1.02, L.zZoomFront],
        [L.rTube * 1.02, L.zOcularFront + 0.004 * S]
    ], tubeSeg);
    const zoomRingMesh = makeMesh('scope_zoom_ring', zoomRingGeo, matRubber);
    zoomRingMesh.rotation.x = Math.PI * 0.5;
    zoomRingMesh.position.set(0, L.tubeY, 0);
    animGroup.add(markNamedPart(zoomRingMesh));
    zoomRingGeo.dispose();

    // Asymmetric Magnification Throw Lever (+X angled up-left)
    const throwLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.016 * S, 0.004 * S, 2, 2.5));
    const throwLeverMesh = makeMesh('scope_zoom_throw_lever', throwLeverGeo, matHardware);
    const zoomMidZ = (L.zOcularFront + L.zZoomFront) * 0.5;
    throwLeverMesh.position.set(L.rZoom * 1.10, L.tubeY + L.rZoom * 0.72, zoomMidZ);
    throwLeverMesh.rotation.z = -0.62;
    animGroup.add(throwLeverMesh);
    throwLeverGeo.dispose();

    // Front Objective Accent Trim Ring
    const objRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObj * 0.98, L.zObjFront - 0.032 * S],
        [L.rObj * 1.06, L.zObjFront - 0.028 * S],
        [L.rObj * 1.06, L.zObjFront - 0.016 * S],
        [L.rObj * 0.98, L.zObjFront - 0.012 * S],
        [L.rObj * 0.98, L.zObjFront - 0.032 * S]
    ], tubeSeg));
    const objRingMesh = makeMesh('scope_objective_trim_ring', objRingGeo, matHardware);
    objRingMesh.rotation.x = Math.PI * 0.5;
    objRingMesh.position.set(0, L.tubeY, 0);
    animGroup.add(objRingMesh);
    objRingGeo.dispose();

    // ---- 3. Central Saddle Block & 3 Sculpted MRAD Turrets ----
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleSize, L.saddleSize, L.zSaddleHalf * 2.0, 0.014 * S, 2, 2.5));
    const saddleMesh = makeMesh('scope_turret_saddle', saddleGeo, matBody);
    saddleMesh.position.set(0, L.tubeY, 0);
    animGroup.add(markNamedPart(saddleMesh));
    saddleGeo.dispose();

    const turretSeg = lodSeg(18, 12);
    const turretCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.012 * S],
        [L.rTurret * 0.94, 0.016 * S], [0, 0.016 * S]
    ], turretSeg));
    const turretCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S], [L.rTurret * 0.96, 0.012 * S], [L.rTurret, 0.018 * S],
        [L.rTurret, L.turretH - 0.006 * S], [L.rTurret * 0.86, L.turretH], [0, L.turretH]
    ], turretSeg));

    // Top Elevation Turret (+Y)
    const elevBaseY = L.tubeY + L.saddleSize * 0.5 - 0.010 * S;
    const elevCollar = makeMesh('turret_elevation_collar', turretCollarGeo, matHardware);
    elevCollar.position.set(0, elevBaseY, 0);
    animGroup.add(elevCollar);
    const elevCap = makeMesh('turret_elevation_cap', turretCapGeo, matRubber);
    elevCap.position.set(0, elevBaseY, 0);
    animGroup.add(markNamedPart(elevCap));

    // Circular Top Elevation MRAD Dial Decal
    const matElevDecal = makeCanvasDecal('decal_turret_elev_mat', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1B1F26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = 5;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx.stroke();
        }
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('UP', cx, cy - 10, w * 0.6);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('0.1 MRAD', cx, cy + 42, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });
    const turretFlatDia = L.rTurret * 1.56;
    mountSurfaceDecal('decal_turret_elevation', elevCap, matElevDecal, [turretFlatDia, turretFlatDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Right Windage Turret (-X)
    const sideOffset = L.saddleSize * 0.5 - 0.010 * S;
    const windCollar = makeMesh('turret_windage_collar', turretCollarGeo, matHardware);
    windCollar.rotation.z = Math.PI * 0.5;
    windCollar.position.set(-sideOffset, L.tubeY, 0);
    animGroup.add(windCollar);
    const windCap = makeMesh('turret_windage_cap', turretCapGeo, matRubber);
    windCap.rotation.z = Math.PI * 0.5;
    windCap.position.set(-sideOffset, L.tubeY, 0);
    animGroup.add(markNamedPart(windCap));

    // Left Parallax & Illumination Turret (+X)
    const paraCollar = makeMesh('turret_parallax_collar', turretCollarGeo, matHardware);
    paraCollar.rotation.z = -Math.PI * 0.5;
    paraCollar.position.set(sideOffset, L.tubeY, 0);
    animGroup.add(paraCollar);
    const paraCap = makeMesh('turret_parallax_cap', turretCapGeo, matRubber);
    paraCap.rotation.z = -Math.PI * 0.5;
    paraCap.position.set(sideOffset, L.tubeY, 0);
    animGroup.add(markNamedPart(paraCap));

    turretCollarGeo.dispose();
    turretCapGeo.dispose();

    // Rear Cantilever Anti-Cant Bubble Level (details back_34 & top_down views)
    const levelHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    const levelHousing = makeMesh('scope_bubble_level_housing', levelHousingGeo, matHardware);
    levelHousing.position.set(L.rRingOuter * 0.86, L.tubeY + L.rTube * 0.64, -L.ringZ);
    animGroup.add(levelHousing);
    levelHousingGeo.dispose();

    const levelVialGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.2);
    const levelVial = makeMesh('scope_bubble_level_vial', levelVialGeo, matEmissive, false);
    levelVial.position.set(L.rRingOuter * 0.90, L.tubeY + L.rTube * 0.68, -L.ringZ);
    animGroup.add(levelVial);
    levelVialGeo.dispose();

    // ---- 4. Coated Lenses & Illuminated Reticle (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.tubeY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });

    // Front Objective Inner Multi-Coated Element (Opaque Glossy) + Outer Curved Glass (FrontSide, depthWrite: false)
    const objCoatGeo = makeLatheProfile([
        [0, L.zObjFront - 0.024 * S], [L.rObj * 0.81, L.zObjFront - 0.024 * S],
        [L.rObj * 0.81, L.zObjFront - 0.017 * S], [L.rObj * 0.45, L.zObjFront - 0.012 * S],
        [0, L.zObjFront - 0.011 * S]
    ], tubeSeg);
    const objCoatMesh = makeMesh('lens_objective_coated_inner', objCoatGeo, matLensCoat, false);
    objCoatMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(markNamedPart(objCoatMesh));
    objCoatGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, L.zObjFront - 0.012 * S], [L.rObj * 0.82, L.zObjFront - 0.012 * S],
        [L.rObj * 0.82, L.zObjFront - 0.007 * S], [L.rObj * 0.48, L.zObjFront - 0.002 * S],
        [0, L.zObjFront - 0.001 * S]
    ], tubeSeg);
    const objGlassMesh = makeMesh('lens_objective_glass', objGlassGeo, matGlass, false);
    objGlassMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(objGlassMesh);
    objGlassGeo.dispose();

    // Rear Ocular Coated Backing + Illuminated Reticle Decal + Outer Glass
    const ocCoatGeo = makeLatheProfile([
        [0, L.zRearEnd + 0.020 * S], [L.rOcular * 0.79, L.zRearEnd + 0.020 * S],
        [L.rOcular * 0.79, L.zRearEnd + 0.014 * S], [0, L.zRearEnd + 0.013 * S]
    ], tubeSeg);
    const ocCoatMesh = makeMesh('lens_ocular_coated_inner', ocCoatGeo, matLensCoat, false);
    ocCoatMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(markNamedPart(ocCoatMesh));
    ocCoatGeo.dispose();

    const matReticleDecal = makeCanvasDecal('decal_reticle_mat', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r, cy); ctx.lineTo(cx - 14, cy);
        ctx.moveTo(cx + 14, cy); ctx.lineTo(cx + r, cy);
        ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy - 14);
        ctx.moveTo(cx, cy + 14); ctx.lineTo(cx, cy + r);
        ctx.stroke();
        for (let k = -3; k <= 3; k++) {
            if (k === 0) continue;
            const d = k * 24;
            ctx.fillStyle = accentHex;
            ctx.beginPath();
            ctx.arc(cx + d, cy, 4, 0, Math.PI * 2);
            ctx.arc(cx, cy + d, 4, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.14, metalness: 0.0,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.45,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const ocReticleDia = L.rOcular * 1.44;
    mountSurfaceDecal('decal_ocular_reticle', ocCoatMesh, matReticleDecal, [ocReticleDia, ocReticleDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    const ocGlassGeo = makeLatheProfile([
        [0, L.zRearEnd + 0.011 * S], [L.rOcular * 0.80, L.zRearEnd + 0.011 * S],
        [L.rOcular * 0.80, L.zRearEnd + 0.006 * S], [0, L.zRearEnd + 0.004 * S]
    ], tubeSeg);
    const ocGlassMesh = makeMesh('lens_ocular_glass', ocGlassGeo, matGlass, false);
    ocGlassMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(ocGlassMesh);
    ocGlassGeo.dispose();

    // Tritium Illumination Pip on Left Parallax Turret
    const pipGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const paraPip = makeMesh('turret_parallax_tritium_pip', pipGeo, matEmissive, false);
    paraPip.position.set(sideOffset + L.turretH + 0.001 * S, 0, 0);
    corePivot.add(paraPip);
    pipGeo.dispose();

    // ---- 5. Structure Knob: Sunshade Hood, Hinged Flip-Up Caps & Piggyback Reflex Sight ----
    if (hasSunshadeAndCaps) {
        // Extended Front Tactical Sunshade Hood
        const shadeEndZ = L.zObjFront + L.sunshadeLen;
        const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rObj * 0.84, L.zObjFront - 0.010 * S],
            [L.rObj * 1.04, L.zObjFront - 0.008 * S],
            [L.rObj * 1.04, shadeEndZ - 0.006 * S],
            [L.rObj * 0.99, shadeEndZ],
            [L.rObj * 0.87, shadeEndZ],
            [L.rObj * 0.87, L.zObjFront - 0.010 * S]
        ], tubeSeg));
        const shadeMesh = makeMesh('scope_sunshade_hood', shadeGeo, matBody);
        shadeMesh.rotation.x = Math.PI * 0.5;
        shadeMesh.position.set(0, L.tubeY, 0);
        animGroup.add(markNamedPart(shadeMesh));
        shadeGeo.dispose();

        // Front Flip-Up Lens Cap (Zeroed Hinge Pivot + Open Preview Offset)
        const capFrontPivot = mountPivotAtLocal('cap_front_pivot', animGroup, [0, L.tubeY + L.rObj * 1.06, shadeEndZ - 0.012 * S], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
        });
        const capFrontOffset = makeOffsetGroup(capFrontPivot, 'cap_front_offset', { rot: [-1.42, 0, 0], pos: [0, 0, 0] });
        const frontCapLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rObj * 1.02, 0], [L.rObj * 1.04, 0.014 * S], [L.rObj * 0.92, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(18, 12)));
        const frontCapLid = makeMesh('scope_front_flip_cap', frontCapLidGeo, matRubber);
        frontCapLid.rotation.x = Math.PI * 0.5;
        frontCapLid.position.set(0, -L.rObj * 1.06, 0.004 * S);
        capFrontOffset.add(markNamedPart(frontCapLid));
        frontCapLidGeo.dispose();

        // Rear Flip-Up Ocular Cap (Zeroed Hinge Pivot + Open Preview Offset)
        const capRearPivot = mountPivotAtLocal('cap_rear_pivot', animGroup, [0, L.tubeY + L.rOcular * 1.08, L.zRearEnd + 0.012 * S], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 115] }
        });
        const capRearOffset = makeOffsetGroup(capRearPivot, 'cap_rear_offset', { rot: [1.38, 0, 0], pos: [0, 0, 0] });
        const rearCapLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rOcular * 1.02, 0], [L.rOcular * 1.04, 0.012 * S], [L.rOcular * 0.90, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(16, 12)));
        const rearCapLid = makeMesh('scope_rear_flip_cap', rearCapLidGeo, matRubber);
        rearCapLid.rotation.x = -Math.PI * 0.5;
        rearCapLid.position.set(0, -L.rOcular * 1.08, -0.004 * S);
        capRearOffset.add(markNamedPart(rearCapLid));
        rearCapLidGeo.dispose();

        // Piggyback Mini Reflex Red-Dot Sight Perched on Front Scope Ring
        const rdsY = L.tubeY + L.rRingOuter + 0.006 * S;
        const rdsBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.056 * S, 0.004 * S, 2, 2.4));
        const rdsBase = makeMesh('piggyback_reflex_base', rdsBaseGeo, matHardware);
        rdsBase.position.set(0, rdsY, L.ringZ);
        animGroup.add(markNamedPart(rdsBase));
        rdsBaseGeo.dispose();

        const rdsHoodPts = [
            [-0.022 * S, 0], [0.022 * S, 0], [0.022 * S, 0.030 * S], [0.014 * S, 0.038 * S],
            [-0.014 * S, 0.038 * S], [-0.022 * S, 0.030 * S]
        ];
        const rdsHolePts = [
            [-0.015 * S, 0.006 * S], [0.015 * S, 0.006 * S], [0.015 * S, 0.026 * S],
            [0.010 * S, 0.031 * S], [-0.010 * S, 0.031 * S], [-0.015 * S, 0.026 * S]
        ];
        const rdsHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rdsHoodPts, 0.024 * S, 0.0025 * S, {
            axis: 'z', cornerRadius: 0.003 * S, holes: [rdsHolePts]
        }));
        const rdsHood = makeMesh('piggyback_reflex_hood', rdsHoodGeo, matBody);
        rdsHood.position.set(0, rdsY + 0.006 * S, L.ringZ + 0.008 * S);
        animGroup.add(rdsHood);
        rdsHoodGeo.dispose();

        const rdsLensGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
        const rdsLens = makeMesh('piggyback_reflex_lens', rdsLensGeo, matGlass, false);
        rdsLens.position.set(0, rdsY + 0.024 * S, L.ringZ + 0.008 * S);
        animGroup.add(rdsLens);
        rdsLensGeo.dispose();

        const rdsDotGeo = new THREE.SphereGeometry(0.0035 * S, 8, 6);
        const rdsDot = makeMesh('piggyback_reflex_dot', rdsDotGeo, matEmissive, false);
        rdsDot.position.set(0, rdsY + 0.024 * S, L.ringZ + 0.008 * S);
        animGroup.add(rdsDot);
        rdsDotGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.tubeY * 0.85, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(mainTubeMesh, { name: 'col_scope_tube', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(mountGroup, { name: 'col_scope_mount', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}