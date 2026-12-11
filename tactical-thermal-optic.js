// Asset: tactical_thermal_optic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical thermal imaging optic with Picatinny QD mount, flip-up cap, OLED telemetry, and optional LRF pod.

export const meta = {
    id: 'tactical_thermal_optic',
    name: 'Tactical Thermal Optic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'thermal_optic'],
    sceneTags: ['tactical', 'thermal', 'optic', 'scope', 'recon', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ops', options: ['obsidian_ops', 'fde_desert', 'od_ranger', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        opticLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.22, step: 0.05 },
        hasRangefinder: { type: 'boolean', group: 'structure', default: true },
        hasSunshade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Recon Thermal MK-IV',
            values: { colorway: 'obsidian_ops', accentColor: '', opticLength: 1.0, hasRangefinder: true, hasSunshade: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact CQB Micro',
            values: { colorway: 'od_ranger', accentColor: '', opticLength: 0.85, hasRangefinder: false, hasSunshade: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Range Sniper Thermal',
            values: { colorway: 'fde_desert', accentColor: '', opticLength: 1.20, hasRangefinder: true, hasSunshade: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Active IR Night Mode',
            values: { colorway: 'obsidian_ops', accentColor: '#FF5E1A', opticLength: 1.05, hasRangefinder: true, hasSunshade: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Bare-Tube Optic',
            values: { colorway: 'arctic_recon', accentColor: '#00E5FF', opticLength: 1.10, hasRangefinder: false, hasSunshade: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_recon_carbine', 'ballistic_nvg_helmet', 'tactical_ammo_crate', 'field_laser_designator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        makeOffsetGroup, mountPivotAtLocal,
        registerStyleUpdater, inferPropVfxRoleProfile, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ops', 'fde_desert', 'od_ranger', 'arctic_recon'], 'obsidian_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const opticLength = clamp(options.opticLength, 0.85, 1.22, 1.0);
    const hasRangefinder = options.hasRangefinder !== undefined ? Boolean(options.hasRangefinder) : true;
    const hasSunshade = options.hasSunshade !== undefined ? Boolean(options.hasSunshade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, opticLength, hasRangefinder, hasSunshade, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        obsidian_ops: { body: '#363D47', metal: '#6E7887', rubber: '#23272E', brass: '#D4A24C', glow: '#FF6A1A', screen: '#00E5FF' },
        fde_desert: { body: '#A68E6E', metal: '#5A554E', rubber: '#2D2924', brass: '#C99B49', glow: '#FF8C24', screen: '#FFB347' },
        od_ranger: { body: '#495C46', metal: '#626C75', rubber: '#242925', brass: '#C7A052', glow: '#39FF88', screen: '#39FF88' },
        arctic_recon: { body: '#CBD5E1', metal: '#738294', rubber: '#2A313B', brass: '#B8C4D0', glow: '#00E5FF', screen: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ops;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const chassisLen = 0.165 * opticLength * S;
    const objTubeLen = 0.105 * opticLength * S;
    const sunshadeLen = hasSunshade ? 0.058 * S : 0;
    const ocularLen = 0.112 * S;
    const mountH = 0.056 * S;
    const bodyW = 0.098 * S;
    const bodyH = 0.102 * S;
    const opticY = mountH + bodyH * 0.56;
    const chassisHalfZ = chassisLen * 0.5;
    const rObj = 0.056 * S;
    const rOcular = 0.036 * S;
    const rTurret = 0.025 * S;
    const rBatt = 0.021 * S;
    const objFrontZ = chassisHalfZ + objTubeLen;
    const hoodEndZ = objFrontZ + sunshadeLen;

    const L = strictLayout({
        S, opticLength, hasRangefinder, hasSunshade,
        mountH, mountW: 0.074 * S, mountHalfW: 0.037 * S, mountLen: 0.132 * S,
        bodyW, bodyH, chassisLen, chassisHalfZ, opticY,
        objTubeLen, sunshadeLen, ocularLen,
        rObj, rOcular, rTurret, rBatt,
        objFrontZ, hoodEndZ,
        focusZ: chassisHalfZ + objTubeLen * 0.42,
        lensZ: objFrontZ - 0.018 * S,
        capHingeZ: hoodEndZ - 0.012 * S,
        rCapHingeY: rObj + 0.008 * S,
        ocularRearZ: -chassisHalfZ - ocularLen,
        topDeckY: opticY + bodyH * 0.5,
        turretZ: chassisHalfZ * 0.34,
        oledZ: -chassisHalfZ * 0.24,
        lrfW: 0.052 * S, lrfH: 0.056 * S, lrfLen: 0.118 * S,
        lrfX: -(bodyW * 0.5 + 0.042 * S),
        lrfY: opticY - 0.004 * S,
        lrfZ: chassisHalfZ * 0.12
    });

    const matBody = makeMat('mat_optic_chassis', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.54, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_optic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_optic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_optic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_optic_lens_glass', 'glass_clear', {
        color: '#8CDFFF', roughness: 0.08, metalness: 0.20, transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGermanium = makeMat('mat_optic_germanium', 'emissive_core', {
        color: '#1E2A38', roughness: 0.12, metalness: 0.44, hdrMetalness: 0.78,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.32 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.32, nightUseAccent: true
    });
    const matLed = makeMat('mat_optic_status_led', 'emissive_core', {
        color: screenHex, roughness: 0.14, metalness: 0.08,
        emissive: screenHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.45,
        nightEmissive: screenHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalOled = makeCanvasDecal('mat_optic_oled_decal', (ctx, w, h) => {
        ctx.fillStyle = '#091119';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = screenHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = screenHex;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('FLIR-WH  4.0X', 28, 68, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 54px monospace';
        ctx.fillText('340M  +0.4', 28, 146, w - 56);
        ctx.fillStyle = '#B8E8FF';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('BAT 94%   50HZ', 28, 212, w - 56);
        ctx.fillStyle = screenHex;
        ctx.fillRect(w - 110, 186, 74, 26);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: screenHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
        nightEmissive: screenHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matDecalDial = makeCanvasDecal('mat_optic_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE6F2';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('UP', cx, cy - 12, w * 0.55);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('0.1 MIL', cx, cy + 32, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    const matDecalSide = makeCanvasDecal('mat_optic_side_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(232, 240, 248, 0.92)';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('MK-IV THERMAL', 18, 52, w - 36);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('640x512 · 50HZ · IP68', 18, 98, w - 36);
    }, { width: 512, height: 128, transparent: true, alphaTest: 0.18, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ops;
        const g = rHex(applied.accentColor, p.glow);
        const sc = rHex(applied.accentColor, p.screen);
        if (matByName.mat_optic_chassis) matByName.mat_optic_chassis.color.set(p.body);
        if (matByName.mat_optic_metal) matByName.mat_optic_metal.color.set(p.metal);
        if (matByName.mat_optic_rubber) matByName.mat_optic_rubber.color.set(p.rubber);
        if (matByName.mat_optic_brass) matByName.mat_optic_brass.color.set(p.brass);
        if (matByName.mat_optic_germanium) {
            setDayEmissive(matByName.mat_optic_germanium, g, 0.28);
            setNightEmissive(matByName.mat_optic_germanium, g, 1.32);
        }
        if (matByName.mat_optic_status_led) {
            matByName.mat_optic_status_led.color.set(sc);
            setDayEmissive(matByName.mat_optic_status_led, sc, 0.45);
            setNightEmissive(matByName.mat_optic_status_led, sc, 1.55);
        }
        if (matByName.mat_optic_oled_decal) {
            setDayEmissive(matByName.mat_optic_oled_decal, sc, 0.35);
            setNightEmissive(matByName.mat_optic_oled_decal, sc, 1.15);
        }
    });

    // ---- 1. Picatinny QD Rail Mount Base & Riser Bridge ----
    const mountBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mountW, L.mountH * 0.56, L.mountLen, 0.006 * S, 2, 2.3));
    const mountBase = markNamedPart(makeMesh('optic_qd_mount_base', mountBaseGeo, matMetal));
    mountBase.position.set(0, L.mountH * 0.28, 0);
    animGroup.add(mountBase);
    mountBaseGeo.dispose();

    const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.mountH * 0.44, L.mountLen * 0.88, 0.004 * S, 1, 2.2));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const jaw = makeMesh(`optic_rail_jaw_${tag}`, clampJawGeo, matRubber);
        jaw.position.set(sgn * (L.mountHalfW - 0.004 * S), L.mountH * 0.24, 0);
        animGroup.add(jaw);
    }
    clampJawGeo.dispose();

    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mountW * 0.78, L.mountH * 0.78, L.mountLen * 0.82, 0.007 * S, 2, 2.3));
    const riserMesh = makeMesh('optic_mount_riser', riserGeo, matMetal);
    riserMesh.position.set(0, L.mountH * 0.74, 0);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const recoilLugGeo = makeRoundedBox(L.mountW * 0.52, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.0);
    for (const [idx, lz] of [-0.036 * S, 0.036 * S].entries()) {
        const lug = makeMesh(`optic_recoil_lug_${idx + 1}`, recoilLugGeo, matBrass);
        lug.position.set(0, 0.007 * S, lz);
        animGroup.add(lug);
    }
    recoilLugGeo.dispose();

    // Articulated QD Throw Lever (left +X side)
    const qdLeverPivot = mountPivotAtLocal('qd_lever_pivot', animGroup, [L.mountHalfW, L.mountH * 0.34, 0.022 * S], {
        role: 'hinge_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
    });
    const qdLeverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.064 * S, 0.004 * S, 2, 2.3));
    const qdLeverBar = markNamedPart(makeMesh('optic_qd_throw_lever', qdLeverBarGeo, matMetal));
    qdLeverBar.position.set(0.006 * S, 0, -0.024 * S);
    qdLeverPivot.add(qdLeverBar);
    qdLeverBarGeo.dispose();

    const qdPinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.026 * S, 8);
    const qdPin = makeMesh('optic_qd_lock_pin', qdPinGeo, matBrass);
    qdPin.position.set(0.002 * S, 0, 0);
    qdLeverPivot.add(qdPin);
    qdPinGeo.dispose();

    // ---- 2. Main Thermal Sensor Chassis & Armor Bumpers ----
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.chassisLen, 0.016 * S, 2, 2.35));
    const chassisMesh = markNamedPart(makeMesh('optic_main_chassis', chassisGeo, matBody));
    chassisMesh.position.set(0, L.opticY, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.64, L.chassisLen * 0.78, 0.005 * S, 2, 2.3));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const bumper = makeMesh(`optic_side_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(sgn * (L.bodyW * 0.5 - 0.001 * S), L.opticY - 0.008 * S, 0);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // Left-side technical stencil decal (+X face)
    mountSurfaceDecal('optic_side_stencil_decal', chassisMesh, matDecalSide, [L.chassisLen * 0.64, 0.024 * S], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.026 * S], conformToSurface: 'auto'
    });

    // Top recessed OLED telemetry bay
    const oledBayW = L.bodyW * 0.62;
    const oledBayD = 0.044 * S;
    const oledBayGeo = makeRecessedPanel(oledBayW, 0.014 * S, oledBayD, 0.006 * S, 0.007 * S, 0.002 * S, { upAxis: '+y' });
    const oledBay = markNamedPart(makeMesh('optic_oled_bay', oledBayGeo, matMetal));
    oledBay.position.set(0, L.topDeckY + 0.003 * S, L.oledZ);
    animGroup.add(oledBay);
    oledBayGeo.dispose();

    mountSurfaceDecal('optic_oled_screen', oledBay, matDecalOled, [oledBayW - 0.014 * S, oledBayD - 0.014 * S], {
        face: '+y', insideRecess: true, recessDepth: 0.007 * S, surfaceOffset: 0.003
    });

    // Tactile top control buttons & status LED
    const btnGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (const [bi, bx] of [-0.020 * S, 0, 0.020 * S].entries()) {
        const btn = makeMesh(`optic_ctrl_btn_${bi + 1}`, btnGeo, matRubber);
        btn.position.set(bx, L.topDeckY + 0.005 * S, -L.chassisHalfZ * 0.66);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const ledMesh = makeMesh('optic_status_led', ledGeo, matLed, false);
    ledMesh.position.set(L.bodyW * 0.30, L.topDeckY + 0.003 * S, L.oledZ);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    // Top Ballistic Elevation Turret + Circular Dial Decal
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.008 * S],
        [L.rTurret * 0.96, 0.010 * S], [L.rTurret, 0.032 * S],
        [L.rTurret * 0.88, 0.038 * S], [0, 0.038 * S]
    ], 16));
    const turretMesh = markNamedPart(makeMesh('optic_elevation_turret', turretGeo, matMetal));
    turretMesh.position.set(0, L.topDeckY - 0.004 * S, L.turretZ);
    animGroup.add(turretMesh);
    turretGeo.dispose();

    const turretRingGeo = makeLatheProfile([
        [L.rTurret * 0.92, 0.008 * S], [L.rTurret * 1.14, 0.008 * S],
        [L.rTurret * 1.14, 0.015 * S], [L.rTurret * 0.92, 0.015 * S]
    ], 16);
    const turretRing = makeMesh('optic_turret_index_ring', turretRingGeo, matBrass);
    turretRing.position.set(0, L.topDeckY - 0.004 * S, L.turretZ);
    animGroup.add(turretRing);
    turretRingGeo.dispose();

    mountSurfaceDecal('optic_turret_dial_decal', turretMesh, matDecalDial, [L.rTurret * 1.56, L.rTurret * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035
    });

    // Left-side Angled Battery Pod (+X rear-lower cheek)
    const battGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBatt * 1.05, 0], [L.rBatt, 0.034 * S],
        [L.rBatt * 1.10, 0.038 * S], [L.rBatt * 1.10, 0.048 * S],
        [L.rBatt * 0.86, 0.052 * S], [0, 0.052 * S]
    ], 14));
    const battMesh = markNamedPart(makeMesh('optic_battery_compartment', battGeo, matMetal));
    battMesh.rotation.z = -Math.PI * 0.5;
    battMesh.position.set(L.bodyW * 0.44, L.opticY - 0.012 * S, -L.chassisHalfZ * 0.46);
    animGroup.add(battMesh);
    battGeo.dispose();

    // ---- 3. Forward Objective Barrel, Focus Ring, Germanium Lens & Flip-Up Cap ----
    const objTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rObj * 0.82, 0], [L.rObj * 0.86, L.objTubeLen * 0.32],
        [L.rObj * 0.98, L.objTubeLen * 0.62], [L.rObj, L.objTubeLen],
        [L.rObj * 0.86, L.objTubeLen], [L.rObj * 0.82, L.objTubeLen * 0.78], [0, L.objTubeLen * 0.78]
    ], 20));
    const objTubeMesh = markNamedPart(makeMesh('optic_objective_barrel', objTubeGeo, matBody));
    objTubeMesh.rotation.x = Math.PI * 0.5;
    objTubeMesh.position.set(0, L.opticY, L.chassisHalfZ - 0.010 * S);
    animGroup.add(objTubeMesh);
    objTubeGeo.dispose();

    // Focus Ring Pivot (zeroed rest pose) + Tactical Throw Lever
    const focusPivot = mountPivotAtLocal('focus_ring_pivot', animGroup, [0, L.opticY, L.focusZ], {
        role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const focusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObj * 0.82, -0.016 * S], [L.rObj * 0.98, -0.014 * S],
        [L.rObj * 0.98, 0.014 * S], [L.rObj * 0.82, 0.016 * S]
    ], 18));
    const focusRingMesh = markNamedPart(makeMesh('optic_focus_ring', focusRingGeo, matRubber));
    focusRingMesh.rotation.x = Math.PI * 0.5;
    focusPivot.add(focusRingMesh);
    focusRingGeo.dispose();

    const throwFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.2));
    const throwFin = makeMesh('optic_focus_throw_lever', throwFinGeo, matBrass);
    throwFin.position.set(L.rObj * 0.76, L.rObj * 0.76, 0);
    throwFin.rotation.z = -Math.PI * 0.25;
    focusPivot.add(throwFin);
    throwFinGeo.dispose();

    // Energy Core Pivot: Coated Germanium Thermal Lens + Outer Protective Glass
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.opticY, L.lensZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const germLensGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rObj * 0.80, -0.006 * S], [L.rObj * 0.80, 0.002 * S],
        [L.rObj * 0.54, 0.012 * S], [0, 0.016 * S]
    ], 18);
    const germLensMesh = markNamedPart(makeMesh('optic_germanium_core', germLensGeo, matGermanium, false));
    germLensMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(germLensMesh);
    germLensGeo.dispose();

    const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObj * 0.78, -0.004 * S], [L.rObj * 0.90, -0.004 * S],
        [L.rObj * 0.90, 0.014 * S], [L.rObj * 0.78, 0.014 * S]
    ], 18));
    const bezelRing = makeMesh('optic_lens_retainer_ring', bezelRingGeo, matBrass);
    bezelRing.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelRing);
    bezelRingGeo.dispose();

    const frontGlassGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rObj * 0.78, 0.018 * S], [L.rObj * 0.78, 0.022 * S], [0, 0.025 * S]
    ], 18);
    const frontGlass = makeMesh('optic_front_ar_glass', frontGlassGeo, matGlass, false);
    frontGlass.rotation.x = Math.PI * 0.5;
    corePivot.add(frontGlass);
    frontGlassGeo.dispose();

    // Optional Extended Sunshade & Top Piggyback Rail
    if (hasSunshade) {
        const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rObj * 0.88, 0], [L.rObj * 1.03, 0], [L.rObj * 1.05, L.sunshadeLen],
            [L.rObj * 0.92, L.sunshadeLen], [L.rObj * 0.92, 0.006 * S], [L.rObj * 0.88, 0.006 * S]
        ], 20));
        const shadeMesh = markNamedPart(makeMesh('optic_objective_sunshade', shadeGeo, matMetal));
        shadeMesh.rotation.x = Math.PI * 0.5;
        shadeMesh.position.set(0, L.opticY, L.objFrontZ - 0.008 * S);
        animGroup.add(shadeMesh);
        shadeGeo.dispose();

        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.068 * S, 0.002 * S, 1, 2.1));
        const railBase = markNamedPart(makeMesh('optic_top_piggyback_rail', railBaseGeo, matMetal));
        railBase.position.set(0, L.opticY + L.rObj * 1.04, L.objFrontZ + L.sunshadeLen * 0.35);
        animGroup.add(railBase);
        railBaseGeo.dispose();

        const slotToothGeo = makeRoundedBox(0.026 * S, 0.006 * S, 0.008 * S, 0.0015 * S, 1, 2.0);
        for (let i = 0; i < 4; i++) {
            const tooth = makeMesh(`optic_top_rail_tooth_${i + 1}`, slotToothGeo, matMetal);
            tooth.position.set(0, L.opticY + L.rObj * 1.04 + 0.007 * S, L.objFrontZ + L.sunshadeLen * 0.35 + (i - 1.5) * 0.016 * S);
            animGroup.add(tooth);
        }
        slotToothGeo.dispose();

        addSocket('optic_rail', animGroup, [0, L.opticY + L.rObj * 1.04 + 0.011 * S, L.objFrontZ + L.sunshadeLen * 0.35], [0, 0, 0], {
            accepts: ['prop_small']
        });
    }

    // Hinged Flip-Up Objective Lens Cap (zeroed pivot + preview open offset)
    const lensCapPivot = mountPivotAtLocal('lens_cap_pivot', animGroup, [0, L.opticY + L.rCapHingeY, L.capHingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
    });
    const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-1.58, 0, 0] });

    const capCollarGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.028 * S, 8);
    const capCollar = makeMesh('optic_cap_hinge_knuckle', capCollarGeo, matMetal);
    capCollar.rotation.z = Math.PI * 0.5;
    lensCapOffset.add(capCollar);
    capCollarGeo.dispose();

    const capDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rObj * 1.06, 0], [L.rObj * 1.06, 0.010 * S],
        [L.rObj * 0.90, 0.016 * S], [0, 0.016 * S]
    ], 18));
    const capDisc = markNamedPart(makeMesh('optic_flip_lens_cap', capDiscGeo, matRubber));
    capDisc.rotation.x = Math.PI * 0.5;
    capDisc.position.set(0, -L.rCapHingeY, 0.004 * S);
    lensCapOffset.add(capDisc);
    capDiscGeo.dispose();

    const capTabGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const capTab = makeMesh('optic_cap_release_tab', capTabGeo, matBrass);
    capTab.position.set(0, -(L.rCapHingeY + L.rObj * 1.02), 0.010 * S);
    lensCapOffset.add(capTab);
    capTabGeo.dispose();

    // ---- 4. Rear Ocular Eyepiece & Accordion Rubber Eyecup (Back-3/4 Polish) ----
    const ocularGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rOcular * 1.06, 0], [L.rOcular * 0.92, L.ocularLen * 0.36],
        [L.rOcular * 1.08, L.ocularLen * 0.52], [L.rOcular * 1.08, L.ocularLen * 0.64],
        [L.rOcular * 0.90, L.ocularLen * 0.68], [0, L.ocularLen * 0.68]
    ], 18));
    const ocularMesh = markNamedPart(makeMesh('optic_ocular_tube', ocularGeo, matMetal));
    ocularMesh.rotation.x = -Math.PI * 0.5;
    ocularMesh.position.set(0, L.opticY, -L.chassisHalfZ + 0.010 * S);
    animGroup.add(ocularMesh);
    ocularGeo.dispose();

    const eyecupGeo = makeLatheProfile([
        [L.rOcular * 0.86, 0], [L.rOcular * 1.04, 0],
        [L.rOcular * 0.94, 0.012 * S], [L.rOcular * 1.12, 0.024 * S],
        [L.rOcular * 0.98, 0.036 * S], [L.rOcular * 1.24, 0.054 * S],
        [L.rOcular * 1.06, 0.056 * S], [L.rOcular * 0.82, 0.020 * S], [L.rOcular * 0.86, 0]
    ], 18);
    const eyecupMesh = markNamedPart(makeMesh('optic_rubber_eyecup', eyecupGeo, matRubber));
    eyecupMesh.rotation.x = -Math.PI * 0.5;
    eyecupMesh.position.set(0, L.opticY, -L.chassisHalfZ - L.ocularLen * 0.52);
    animGroup.add(eyecupMesh);
    eyecupGeo.dispose();

    const rearReticleGeo = makeLatheProfile([
        [0, 0], [L.rOcular * 0.68, 0], [L.rOcular * 0.68, 0.004 * S], [0, 0.006 * S]
    ], 14);
    const rearReticle = makeMesh('optic_rear_reticle_core', rearReticleGeo, matGermanium, false);
    rearReticle.rotation.x = -Math.PI * 0.5;
    rearReticle.position.set(0, L.opticY, -L.chassisHalfZ - L.ocularLen * 0.56);
    animGroup.add(rearReticle);
    rearReticleGeo.dispose();

    // ---- 5. Optional Side-Mounted Laser Rangefinder (LRF) Pod (-X Asymmetric Hero Accent) ----
    if (hasRangefinder) {
        const lrfBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lrfW, L.lrfH, L.lrfLen, 0.010 * S, 2, 2.3));
        const lrfBody = markNamedPart(makeMesh('optic_lrf_pod', lrfBodyGeo, matBody));
        lrfBody.position.set(L.lrfX, L.lrfY, L.lrfZ);
        animGroup.add(lrfBody);
        lrfBodyGeo.dispose();

        for (const [idx, bz] of [L.lrfZ - 0.032 * S, L.lrfZ + 0.032 * S].entries()) {
            const bridge = makeStrutBetween(
                `optic_lrf_bracket_${idx + 1}`,
                [-L.bodyW * 0.42, L.lrfY, bz],
                [L.lrfX + L.lrfW * 0.36, L.lrfY, bz],
                0.011 * S, matMetal, { embed: 0.012 * S, radialSeg: 8 }
            );
            animGroup.add(bridge);
        }

        const lrfBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.009 * S, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S], [0.009 * S, 0.010 * S]
        ], 12));
        const lrfGlassGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.003 * S], [0, 0.004 * S]], 12);
        for (const [idx, ly] of [L.lrfY + 0.012 * S, L.lrfY - 0.012 * S].entries()) {
            const bezel = makeMesh(`optic_lrf_aperture_${idx + 1}`, lrfBezelGeo, matMetal);
            bezel.rotation.x = Math.PI * 0.5;
            bezel.position.set(L.lrfX, ly, L.lrfZ + L.lrfLen * 0.5 - 0.002 * S);
            animGroup.add(bezel);

            const lGlass = makeMesh(`optic_lrf_lens_${idx + 1}`, lrfGlassGeo, idx === 0 ? matLed : matGlass, false);
            lGlass.rotation.x = Math.PI * 0.5;
            lGlass.position.set(L.lrfX, ly, L.lrfZ + L.lrfLen * 0.5 + 0.002 * S);
            animGroup.add(lGlass);
        }
        lrfBezelGeo.dispose();
        lrfGlassGeo.dispose();

        // Armored LEMO data cable linking LRF rear into chassis
        const cableGeo = makeTaperedTube([
            [L.lrfX + 0.006 * S, L.lrfY - 0.004 * S, L.lrfZ - L.lrfLen * 0.46],
            [L.lrfX + 0.008 * S, L.lrfY - 0.010 * S, L.lrfZ - L.lrfLen * 0.62],
            [-L.bodyW * 0.54, L.lrfY - 0.010 * S, -L.chassisHalfZ * 0.72],
            [-L.bodyW * 0.42, L.lrfY - 0.004 * S, -L.chassisHalfZ * 0.58]
        ], 0.0055 * S, 12, 8);
        animGroup.add(makeMesh('optic_lrf_data_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // ---- 6. Corner Fastener Bolts (Tertiary Hardware Polish) ----
    const boltGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.006 * S, 6);
    for (const [si, sgn] of [1, -1].entries()) {
        for (const [zi, bz] of [-L.chassisHalfZ * 0.62, L.chassisHalfZ * 0.62].entries()) {
            const bolt = makeMesh(`optic_chassis_bolt_${si}_${zi}`, boltGeo, matBrass);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sgn * (L.bodyW * 0.5 + 0.001 * S), L.opticY + L.bodyH * 0.28, bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.opticY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([chassisMesh, objTubeMesh, ocularMesh], { name: 'col_optic_body', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([mountBase, riserMesh], { name: 'col_optic_mount', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}