// Asset: laser_targeting_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical laser targeting scope with rail mount, articulated turrets, optional PEQ laser pod & sunshade.

export const meta = {
    id: 'laser_targeting_scope',
    name: 'Laser Targeting Scope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'laser_sight'],
    sceneTags: ['scope', 'optic', 'laser', 'tactical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.04 },
        hasLaserPod: { type: 'boolean', group: 'structure', default: true },
        hasSunshade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Recon Scope', values: { rarity: 'epic', accentColor: '', tubeLength: 0.44, hasLaserPod: true, hasSunshade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Compact Optic', values: { rarity: 'rare', accentColor: '', tubeLength: 0.34, hasLaserPod: false, hasSunshade: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Range Marksman', values: { rarity: 'legendary', accentColor: '', tubeLength: 0.54, hasLaserPod: true, hasSunshade: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Vision Laser', values: { rarity: 'epic', accentColor: '#00E5FF', tubeLength: 0.46, hasLaserPod: true, hasSunshade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Assault Laser Reflex', values: { rarity: 'legendary', accentColor: '#FF3B6B', tubeLength: 0.40, hasLaserPod: true, hasSunshade: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_pulse_rifle', 'holo_reflex_sight', 'ammo_supply_crate', 'cyber_recon_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLength = clamp(options.tubeLength, 0.34, 0.54, 0.44);
    const hasLaserPod = options.hasLaserPod !== undefined ? Boolean(options.hasLaserPod) : true;
    const hasSunshade = options.hasSunshade !== undefined ? Boolean(options.hasSunshade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, tubeLength, hasLaserPod, hasSunshade, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { body: '#495462', dark: '#2C323B', metal: '#A6B4C2', rubber: '#272B31', laser: '#00E5FF', lens: '#76D7FA' },
        epic: { body: '#3C464F', dark: '#262B32', metal: '#D4A24C', rubber: '#22262B', laser: '#39FF88', lens: '#8FD3F4' },
        legendary: { body: '#4A433B', dark: '#2A2724', metal: '#E6B84C', rubber: '#252320', laser: '#FF3B6B', lens: '#9BE0FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const laserHex = resolveHex(accentColor, pal.laser);

    const L = strictLayout({
        S,
        halfL: tubeLength * 0.5 * S,
        rTube: 0.044 * S,
        rObj: 0.068 * S,
        rOcu: 0.056 * S,
        rTurret: 0.030 * S,
        rLaser: 0.022 * S,
        railW: 0.088 * S,
        railH: 0.036 * S,
        railLen: tubeLength * 0.62 * S,
        mountGapH: 0.044 * S,
        tubeY: (0.036 + 0.044 + 0.044) * S,
        saddleW: 0.112 * S,
        saddleH: 0.112 * S,
        saddleD: 0.098 * S,
        sunshadeLen: 0.072 * S,
        podW: 0.064 * S,
        podH: 0.058 * S,
        podD: 0.148 * S,
        podX: 0.096 * S,
        podY: (0.036 + 0.044 + 0.044 + 0.008) * S,
        podZ: 0.018 * S
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_scope_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLaser = makeMat('mat_scope_laser', 'emissive_core', {
        color: laserHex, roughness: 0.10, metalness: 0.10,
        emissive: laserHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
        nightEmissive: laserHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.laser);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_dark) matByName.mat_scope_dark.color.set(p.dark);
        if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
        if (matByName.mat_scope_glass) matByName.mat_scope_glass.color.set(p.lens);
        if (matByName.mat_scope_laser) {
            matByName.mat_scope_laser.color.set(g);
            setDayEmissive(matByName.mat_scope_laser, g, 0.45);
            setNightEmissive(matByName.mat_scope_laser, g, 1.55);
        }
    });

    // 1. Picatinny Rail Mount Base & Cantilever Clamp Rings
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railLen, 0.008 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('scope_rail_base', railBaseGeo, matDark));
    railBase.position.set(0, L.railH * 0.5, -0.006 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.railH * 0.62, L.railLen * 0.90, 0.004 * S, 2, 2.4));
    for (const [si, sx] of [-1, 1].entries()) {
        const jaw = makeMesh(`scope_rail_jaw_${si === 0 ? 'r' : 'l'}`, jawGeo, matBody);
        jaw.position.set(sx * (L.railW * 0.50), L.railH * 0.42, -0.006 * S);
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.005 * S], [0.018 * S, 0.014 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
    ], 6));
    for (const [ni, nz] of [-L.railLen * 0.30, L.railLen * 0.28].entries()) {
        const nut = makeMesh(`scope_rail_nut_${ni + 1}`, nutGeo, matMetal);
        nut.rotation.z = Math.PI * 0.5;
        nut.position.set(-L.railW * 0.52, L.railH * 0.46, nz - 0.006 * S);
        animGroup.add(nut);
    }
    nutGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.012 * S], [0.056 * S, -0.010 * S], [0.068 * S, 0.006 * S],
        [0.052 * S, 0.014 * S], [-0.014 * S, 0.012 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const qdLever = markNamedPart(makeMesh('scope_qd_lever', leverGeo, matMetal));
    qdLever.position.set(L.railW * 0.56, L.railH * 0.48, -0.012 * S);
    animGroup.add(qdLever);
    leverGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_scope_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('OP-3D MK-IV', 22, 48, w - 44);
        ctx2d.fillStyle = laserHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('4-16x50 LRF', 22, 86, w - 44);
        ctx2d.fillStyle = '#9BA6B2';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('CLASS 3R LASER', 22, 114, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('scope_rail_spec_decal', railBase, specDecalMat, [L.railLen * 0.56, L.railH * 0.64], {
        face: '+x', surfaceOffset: 0.011 * S, parent: animGroup
    });

    const ringZList = [-L.railLen * 0.28, L.railLen * 0.26];
    const rRingOuter = L.rTube + 0.016 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.45, L.mountGapH + 0.022 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTube * 0.94, -0.022 * S], [rRingOuter, -0.022 * S], [rRingOuter + 0.004 * S, -0.014 * S],
        [rRingOuter + 0.004 * S, 0.014 * S], [rRingOuter, 0.022 * S], [L.rTube * 0.94, 0.022 * S]
    ], 16));
    const boltGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const [ri, rz] of ringZList.entries()) {
        const ped = makeMesh(`scope_mount_pedestal_${ri === 0 ? 'r' : 'f'}`, pedGeo, matDark);
        ped.position.set(0, L.railH + L.mountGapH * 0.48, rz);
        animGroup.add(ped);

        const ring = markNamedPart(makeMesh(`scope_mount_ring_${ri === 0 ? 'r' : 'f'}`, ringGeo, matDark));
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.tubeY, rz);
        animGroup.add(ring);

        for (const sx of [-1, 1]) {
            const lug = makeMesh(`scope_ring_lug_${ri}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.026 * S, 0.036 * S, 0.004 * S, 1, 2.3), matDark);
            lug.position.set(sx * (rRingOuter + 0.006 * S), L.tubeY, rz);
            animGroup.add(lug);

            const bolt = makeMesh(`scope_ring_bolt_${ri}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
            bolt.position.set(sx * (rRingOuter + 0.007 * S), L.tubeY + 0.015 * S, rz);
            animGroup.add(bolt);
        }
    }
    pedGeo.dispose();
    ringGeo.dispose();
    boltGeo.dispose();

    // Top mini-accessory rail on front scope ring (top-down polish)
    const topMiniRail = makeMesh('scope_top_mini_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.048 * S, 0.003 * S, 1, 2.4)), matMetal);
    topMiniRail.position.set(0, L.tubeY + rRingOuter + 0.005 * S, ringZList[1]);
    animGroup.add(topMiniRail);

    // 2. Main Sculpted Optical Tube (Watertight Lathe along +Z)
    const zOcuEnd = -L.halfL;
    const zObjEnd = L.halfL;
    const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, zOcuEnd + 0.024 * S],
        [L.rOcu * 0.74, zOcuEnd + 0.024 * S],
        [L.rOcu * 0.80, zOcuEnd + 0.004 * S],
        [L.rOcu * 0.96, zOcuEnd],
        [L.rOcu, zOcuEnd + 0.012 * S],
        [L.rOcu, zOcuEnd + 0.072 * S],
        [L.rTube * 1.12, zOcuEnd + 0.098 * S],
        [L.rTube, zOcuEnd + 0.114 * S],
        [L.rTube, zObjEnd - 0.128 * S],
        [L.rObj * 0.92, zObjEnd - 0.076 * S],
        [L.rObj, zObjEnd - 0.058 * S],
        [L.rObj, zObjEnd - 0.008 * S],
        [L.rObj * 0.95, zObjEnd],
        [L.rObj * 0.84, zObjEnd],
        [L.rObj * 0.80, zObjEnd - 0.026 * S],
        [0, zObjEnd - 0.026 * S]
    ], 22));
    const mainTube = markNamedPart(makeMesh('scope_main_tube', tubeGeo, matBody));
    mainTube.rotation.x = Math.PI * 0.5;
    mainTube.position.set(0, L.tubeY, 0);
    animGroup.add(mainTube);
    tubeGeo.dispose();

    // Front Objective Optic Core (opaque emissive) + Outer Glass Lens
    const objCoreGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.78, 0], [L.rObj * 0.78, 0.008 * S], [0, 0.014 * S]
    ], 18);
    const objCore = markNamedPart(makeMesh('scope_obj_optic_core', objCoreGeo, matLaser, false));
    objCore.rotation.x = Math.PI * 0.5;
    objCore.position.set(0, L.tubeY, zObjEnd - 0.024 * S);
    animGroup.add(objCore);
    objCoreGeo.dispose();

    const objLensGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.82, 0], [L.rObj * 0.82, 0.006 * S], [L.rObj * 0.56, 0.015 * S], [0, 0.019 * S]
    ], 18);
    const objLens = markNamedPart(makeMesh('scope_obj_lens', objLensGeo, matGlass, false));
    objLens.rotation.x = Math.PI * 0.5;
    objLens.position.set(0, L.tubeY, zObjEnd - 0.016 * S);
    animGroup.add(objLens);
    objLensGeo.dispose();

    // Rear Ocular Optic Core + Glass Lens (back_34 detail)
    const ocuCoreGeo = makeLatheProfile([
        [0, 0], [L.rOcu * 0.72, 0], [L.rOcu * 0.72, 0.006 * S], [0, 0.010 * S]
    ], 16);
    const ocuCore = makeMesh('scope_ocu_optic_core', ocuCoreGeo, matLaser, false);
    ocuCore.rotation.x = -Math.PI * 0.5;
    ocuCore.position.set(0, L.tubeY, zOcuEnd + 0.022 * S);
    animGroup.add(ocuCore);
    ocuCoreGeo.dispose();

    const ocuLensGeo = makeLatheProfile([
        [0, 0], [L.rOcu * 0.76, 0], [L.rOcu * 0.76, 0.005 * S], [0, 0.012 * S]
    ], 16);
    const ocuLens = makeMesh('scope_ocu_lens', ocuLensGeo, matGlass, false);
    ocuLens.rotation.x = -Math.PI * 0.5;
    ocuLens.position.set(0, L.tubeY, zOcuEnd + 0.015 * S);
    animGroup.add(ocuLens);
    ocuLensGeo.dispose();

    // Rubberized Eyecup & Magnification Zoom Ring
    const eyecupGeo = makeLatheProfile([
        [L.rOcu * 0.84, -0.028 * S], [L.rOcu * 1.12, -0.028 * S], [L.rOcu * 1.16, -0.012 * S],
        [L.rOcu * 1.06, 0.014 * S], [L.rOcu * 0.94, 0.014 * S], [L.rOcu * 0.84, -0.012 * S]
    ], 18);
    const eyecup = markNamedPart(makeMesh('scope_rubber_eyecup', eyecupGeo, matRubber));
    eyecup.rotation.x = Math.PI * 0.5;
    eyecup.position.set(0, L.tubeY, zOcuEnd);
    animGroup.add(eyecup);
    eyecupGeo.dispose();

    const zoomZ = zOcuEnd + 0.088 * S;
    const zoomRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTube * 1.02, -0.020 * S], [L.rOcu * 1.08, -0.018 * S], [L.rOcu * 1.12, -0.006 * S],
        [L.rOcu * 1.08, 0.006 * S], [L.rOcu * 1.12, 0.018 * S], [L.rTube * 1.02, 0.020 * S]
    ], 18));
    const zoomRing = markNamedPart(makeMesh('scope_zoom_ring', zoomRingGeo, matRubber));
    zoomRing.rotation.x = Math.PI * 0.5;
    zoomRing.position.set(0, L.tubeY, zoomZ);
    animGroup.add(zoomRing);
    zoomRingGeo.dispose();

    const throwLever = makeMesh('scope_zoom_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4)), matMetal);
    throwLever.position.set(-L.rOcu * 0.78, L.tubeY + L.rOcu * 0.86, zoomZ);
    throwLever.rotation.z = 0.62;
    animGroup.add(throwLever);

    // 3. Central Turret Saddle + Articulated Elevation & Windage Dials
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.016 * S, 2, 2.5));
    const turretSaddle = markNamedPart(makeMesh('scope_turret_saddle', saddleGeo, matBody));
    turretSaddle.position.set(0, L.tubeY, 0);
    animGroup.add(turretSaddle);
    saddleGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_scope_dial_ticks', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx2d.fillStyle = '#20242A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8EEF4';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? rad * 0.58 : rad * 0.72;
            ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.88), cy + Math.sin(a) * (rad * 0.88));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = laserHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('0.1M', cx, cy, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    const turretCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rTurret * 0.88, -0.008 * S], [L.rTurret * 1.02, 0.006 * S],
        [L.rTurret * 1.02, 0.032 * S], [L.rTurret * 0.92, 0.038 * S], [0, 0.038 * S]
    ], 16));

    // Top Elevation Turret
    const turretElevPivot = markNamedPart(mountPivotAtLocal('turret_elev_pivot', animGroup, [0, L.tubeY + L.saddleH * 0.48, 0], {
        role: 'dial_rotary', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const elevMesh = makeMesh('scope_elev_turret', turretCapGeo, matMetal);
    turretElevPivot.add(elevMesh);
    mountSurfaceDecal('scope_elev_dial_decal', elevMesh, dialDecalMat, [L.rTurret * 1.56, L.rTurret * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretElevPivot
    });

    // Right-Side (-X) Windage Turret
    const turretWindPivot = markNamedPart(mountPivotAtLocal('turret_wind_pivot', animGroup, [-L.saddleW * 0.48, L.tubeY, 0], {
        role: 'dial_rotary', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const windMesh = makeMesh('scope_wind_turret', turretCapGeo, matMetal);
    windMesh.rotation.z = Math.PI * 0.5;
    turretWindPivot.add(windMesh);
    mountSurfaceDecal('scope_wind_dial_decal', windMesh, dialDecalMat, [L.rTurret * 1.48, L.rTurret * 1.48], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretWindPivot
    });
    turretCapGeo.dispose();

    // 4. Optional Side-Mounted Laser Targeting Pod (+X Hero Asymmetry)
    let muzzlePos = [0, L.tubeY, zObjEnd + (hasSunshade ? L.sunshadeLen : 0) + 0.008 * S];

    if (hasLaserPod) {
        const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.064 * S, 0.008 * S, 2, 2.4));
        const podBridge = makeMesh('scope_laser_bridge', bridgeGeo, matDark);
        podBridge.position.set(L.saddleW * 0.52, L.podY - 0.004 * S, L.podZ - 0.012 * S);
        animGroup.add(podBridge);
        bridgeGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.012 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('scope_laser_pod', podGeo, matBody));
        laserPod.position.set(L.podX, L.podY, L.podZ);
        animGroup.add(laserPod);
        podGeo.dispose();

        // Top recessed telemetry panel on laser pod
        const panelGeo = makeRecessedPanel(L.podW * 0.72, 0.014 * S, L.podD * 0.54, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
        const podPanel = makeMesh('scope_laser_top_panel', panelGeo, matDark);
        podPanel.position.set(L.podX, L.podY + L.podH * 0.48, L.podZ - 0.008 * S);
        animGroup.add(podPanel);
        panelGeo.dispose();

        const hudDecalMat = makeCanvasDecal('mat_scope_laser_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1418';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = laserHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = laserHex;
            ctx2d.font = 'bold 42px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('420m', w * 0.5, h * 0.46, w - 36);
            ctx2d.fillStyle = '#B8D4E0';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('LOCK OK', w * 0.5, h * 0.78, w - 36);
        }, {
            width: 256, height: 192, transparent: false, roughness: 0.16, metalness: 0.10,
            dayEmissive: laserHex, dayEmissiveIntensity: 0.35, nightEmissive: laserHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('scope_laser_hud_decal', podPanel, hudDecalMat, [L.podW * 0.52, L.podD * 0.38], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Front laser emitter shroud & core_pivot diode
        const emitterZ = L.podZ + L.podD * 0.5;
        const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S], [L.rLaser * 1.06, -0.010 * S], [L.rLaser * 1.12, 0.018 * S],
            [L.rLaser * 0.94, 0.024 * S], [L.rLaser * 0.78, 0.024 * S], [L.rLaser * 0.72, 0.006 * S], [0, 0.006 * S]
        ], 14));
        const emitterShroud = markNamedPart(makeMesh('scope_laser_emitter', shroudGeo, matMetal));
        emitterShroud.rotation.x = Math.PI * 0.5;
        emitterShroud.position.set(L.podX, L.podY, emitterZ);
        animGroup.add(emitterShroud);
        shroudGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.podX, L.podY, emitterZ + 0.012 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLaser * 0.56, 0)));
        corePivot.add(makeMesh('scope_laser_diode', diodeGeo, matLaser, false));
        diodeGeo.dispose();

        // Rear battery cap + coiled pressure cable tucked into rail mount
        const battCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLaser * 0.90, 0], [L.rLaser * 0.96, 0.014 * S], [L.rLaser * 0.84, 0.020 * S], [0, 0.020 * S]
        ], 12));
        const battCap = makeMesh('scope_laser_battery_cap', battCapGeo, matMetal);
        battCap.rotation.x = -Math.PI * 0.5;
        battCap.position.set(L.podX, L.podY, L.podZ - L.podD * 0.48);
        animGroup.add(battCap);
        battCapGeo.dispose();

        const cableGeo = makeTaperedTube([
            [L.podX - 0.014 * S, L.podY - L.podH * 0.40, L.podZ - L.podD * 0.30],
            [L.podX - 0.020 * S, L.railH + 0.032 * S, L.podZ - L.podD * 0.34],
            [L.railW * 0.40, L.railH + 0.014 * S, -0.026 * S]
        ], 0.0065 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('scope_pressure_cable', cableGeo, matRubber));
        cableGeo.dispose();

        muzzlePos = [L.podX, L.podY, emitterZ + 0.028 * S];
    } else {
        // Fallback energy core status crystal on central turret housing
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.saddleW * 0.48, L.tubeY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        corePivot.add(makeMesh('scope_status_core', crystalGeo, matLaser, false));
        crystalGeo.dispose();
    }

    // 5. Optional Front Sunshade Hood & Articulated Flip-Up Lens Cap
    if (hasSunshade) {
        const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rObj * 0.90, -0.012 * S], [L.rObj * 1.05, -0.012 * S], [L.rObj * 1.07, L.sunshadeLen],
            [L.rObj * 0.94, L.sunshadeLen], [L.rObj * 0.90, 0.004 * S]
        ], 20));
        const sunshade = markNamedPart(makeMesh('scope_sunshade_hood', shadeGeo, matDark));
        sunshade.rotation.x = Math.PI * 0.5;
        sunshade.position.set(0, L.tubeY, zObjEnd);
        animGroup.add(sunshade);
        shadeGeo.dispose();

        const capPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [0, L.tubeY + L.rObj * 1.04, zObjEnd + L.sunshadeLen - 0.008 * S], {
            role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-135, 0] }, defaultOpenRatio: 0.72
        }));
        const capOffset = makeOffsetGroup(capPivot, 'lens_cap_offset', [-Math.PI * 0.58, 0, 0]);
        const capHinge = makeMesh('scope_cap_hinge', makeRoundedBox(0.028 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.3), matMetal);
        capHinge.position.set(0, 0, 0);
        capOffset.add(capHinge);

        const capDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rObj * 1.06, 0], [L.rObj * 1.08, 0.012 * S], [L.rObj * 0.94, 0.016 * S], [0, 0.016 * S]
        ], 18));
        const capDisc = markNamedPart(makeMesh('scope_flip_cap', capDiscGeo, matRubber));
        capDisc.rotation.x = Math.PI * 0.5;
        capDisc.position.set(0, -L.rObj * 1.02, 0.004 * S);
        capOffset.add(capDisc);
        capDiscGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.tubeY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, muzzlePos, [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_scope_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}