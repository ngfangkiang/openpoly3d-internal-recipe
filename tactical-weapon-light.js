// Asset: tactical_weapon_light | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky stylized rail-mounted tactical weapon light with crenellated strike bezel, QD mount, laser pod & emitter core.

export const meta = {
    id: 'tactical_weapon_light',
    name: 'Tactical Weapon Light',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rail_mountable', 'tactical_illumination', 'energy_core'],
    sceneTags: ['weapon', 'tactical', 'flashlight', 'scifi', 'trooper', 'attachment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'obsidian', options: ['obsidian', 'fde_tan', 'od_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.48, step: 0.04 },
        hasRailMount: { type: 'boolean', group: 'structure', default: true },
        hasLaserPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Recon Light',
            values: { finish: 'obsidian', accentColor: '', bodyLength: 0.36, hasRailMount: true, hasLaserPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pistol Light',
            values: { finish: 'fde_tan', accentColor: '', bodyLength: 0.28, hasRailMount: true, hasLaserPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Scout Illuminator',
            values: { finish: 'od_tactical', accentColor: '', bodyLength: 0.48, hasRailMount: true, hasLaserPod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Strobe',
            values: { finish: 'obsidian', accentColor: '#00E5FF', bodyLength: 0.40, hasRailMount: true, hasLaserPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Handheld Duty Torch',
            values: { finish: 'fde_tan', accentColor: '#FF9E2C', bodyLength: 0.32, hasRailMount: false, hasLaserPod: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_holographic_optic', 'modular_suppressor_can', 'tactical_foregrip_angled', 'scifi_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['obsidian', 'fde_tan', 'od_tactical'], 'obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.28, 0.48, 0.36);
    const hasRailMount = options.hasRailMount !== undefined ? Boolean(options.hasRailMount) : true;
    const hasLaserPod = options.hasLaserPod !== undefined ? Boolean(options.hasLaserPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bodyLength, hasRailMount, hasLaserPod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        obsidian: {
            body: '#3A414A',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            rubber: '#262A30',
            glow: '#FFF2CC',
            status: '#00E5FF',
            laser: '#FF3B6B'
        },
        fde_tan: {
            body: '#9E8564',
            steel: '#7A828E',
            brass: '#D4A24C',
            rubber: '#342E28',
            glow: '#FFF4D4',
            status: '#FF9E2C',
            laser: '#FF3B6B'
        },
        od_tactical: {
            body: '#4C5E48',
            steel: '#A8B4C0',
            brass: '#CFA04B',
            rubber: '#282D28',
            glow: '#E6F9FF',
            status: '#00E5FF',
            laser: '#3BFA7A'
        }
    };
    const pal = PALETTES[finish] || PALETTES.obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);
    const statusHex = resolveHex(accentColor, pal.status);
    const laserHex = resolveHex(accentColor, pal.laser);

    const bodyLen = bodyLength * S;
    const zBodyRear = -bodyLen * 0.42;
    const zBodyFront = bodyLen * 0.24;
    const headLen = 0.135 * S;
    const zHeadFront = zBodyFront + headLen;
    const bezelToothLen = 0.022 * S;

    const L = strictLayout({
        S,
        bodyLen,
        zBodyRear,
        zBodyFront,
        headLen,
        zHeadRear: zBodyFront - 0.012 * S,
        zHeadFront,
        bezelFrontZ: zHeadFront + bezelToothLen,
        emitterZ: zHeadFront - 0.044 * S,
        lensZ: zHeadFront - 0.008 * S,
        zTailFront: zBodyRear + 0.012 * S,
        zTailRear: zBodyRear - 0.072 * S,
        tailSwitchZ: zBodyRear - 0.082 * S,
        rBody: 0.044 * S,
        rGrip: 0.050 * S,
        rNeck: 0.056 * S,
        rBezel: 0.078 * S,
        rLens: 0.062 * S,
        rTail: 0.052 * S,
        railW: 0.068 * S,
        railH: 0.044 * S,
        railLen: bodyLen * 0.56,
        railBaseY: 0.062 * S,
        railCenterZ: -0.015 * S,
        podCenterX: 0.098 * S,
        podCenterY: 0.006 * S,
        podCenterZ: 0.020 * S,
        podW: 0.052 * S,
        podH: 0.056 * S,
        podLen: 0.145 * S,
        hasRailMount,
        hasLaserPod
    });

    const matBody = makeMat('mat_light_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_light_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matReflector = makeMat('mat_light_reflector', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_light_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_light_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_light_glass', 'glass_clear', {
        color: '#A8E2FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matEmitter = makeMat('mat_light_emitter', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matStatus = makeMat('mat_light_status', 'emissive_core', {
        color: statusHex, roughness: 0.14, metalness: 0.10,
        emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: statusHex, dayEmissiveIntensity: 0.30,
        nightEmissive: statusHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLaser = makeMat('mat_light_laser', 'emissive_core', {
        color: laserHex, roughness: 0.12, metalness: 0.10,
        emissive: laserHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.28,
        nightEmissive: laserHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.obsidian;
        const gHex = rHex(applied.accentColor, p.glow);
        const sHex = rHex(applied.accentColor, p.status);
        const lHex = rHex(applied.accentColor, p.laser);
        if (matByName.mat_light_body) matByName.mat_light_body.color.set(p.body);
        if (matByName.mat_light_steel) matByName.mat_light_steel.color.set(p.steel);
        if (matByName.mat_light_brass) matByName.mat_light_brass.color.set(p.brass);
        if (matByName.mat_light_rubber) matByName.mat_light_rubber.color.set(p.rubber);
        if (matByName.mat_light_emitter) {
            matByName.mat_light_emitter.color.set(gHex);
            setDayEmissive(matByName.mat_light_emitter, gHex, 0.38);
            setNightEmissive(matByName.mat_light_emitter, gHex, 1.85);
        }
        if (matByName.mat_light_status) {
            matByName.mat_light_status.color.set(sHex);
            setDayEmissive(matByName.mat_light_status, sHex, 0.30);
            setNightEmissive(matByName.mat_light_status, sHex, 1.45);
        }
        if (matByName.mat_light_laser) {
            matByName.mat_light_laser.color.set(lHex);
            setDayEmissive(matByName.mat_light_laser, lHex, 0.28);
            setNightEmissive(matByName.mat_light_laser, lHex, 1.65);
        }
    });

    const radSeg = lodSeg(22, 12);

    // 1. Main Battery Tube (Watertight Lathe aligned along +Z via rotation.x = +PI/2)
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zBodyRear],
        [L.rBody * 0.92, L.zBodyRear],
        [L.rBody, L.zBodyRear + 0.010 * S],
        [L.rBody, L.zBodyFront - 0.010 * S],
        [L.rBody * 0.94, L.zBodyFront],
        [0, L.zBodyFront]
    ], radSeg, null, 38), 0.12);
    const bodyMesh = markNamedPart(makeMesh('weapon_light_body', bodyGeo, matBody));
    bodyMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Knurled Rubber Overmold Grip Sleeve
    const gripStart = L.zBodyRear + 0.026 * S;
    const gripEnd = L.zBodyFront - 0.026 * S;
    const gripGeo = makeLatheProfile([
        [0, gripStart],
        [L.rBody * 0.96, gripStart],
        [L.rGrip, gripStart + 0.008 * S],
        [L.rGrip, gripEnd - 0.008 * S],
        [L.rBody * 0.96, gripEnd],
        [0, gripEnd]
    ], radSeg, null, 40);
    const gripMesh = markNamedPart(makeMesh('body_grip_sleeve', gripGeo, matRubber));
    gripMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Anti-Roll Octagonal Retaining Collars (Front & Rear of Body)
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const r = L.rGrip * 1.12;
        octPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.026 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const collarRear = markNamedPart(makeMesh('body_collar_rear', collarGeo, matBody));
    collarRear.position.set(0, 0, L.zBodyRear + 0.016 * S);
    animGroup.add(collarRear);

    const collarFront = markNamedPart(makeMesh('body_collar_front', collarGeo, matBody));
    collarFront.position.set(0, 0, L.zBodyFront - 0.016 * S);
    animGroup.add(collarFront);
    collarGeo.dispose();

    // Serialized Side Boss & 512px Spec Plate Decal (-X Flank, always unobstructed)
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.096 * S, 0.006 * S, 2, 2.55));
    const bossMesh = markNamedPart(makeMesh('body_serial_plate', bossGeo, matBody));
    bossMesh.position.set(-L.rBody - 0.008 * S, 0, -0.020 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const serialDecalMat = makeCanvasDecal('mat_light_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('OP3D-X900', 30, 82, w - 60);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('1800 LM · IPX8', 30, 140, w - 60);
        ctx2d.fillStyle = '#8FA0B2';
        ctx2d.font = '28px monospace';
        ctx2d.fillText('SN 04-8821-TAC', 30, 198, w - 60);
        ctx2d.fillStyle = statusHex;
        ctx2d.fillRect(w - 92, 42, 54, 18);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('body_serial_decal', bossMesh, serialDecalMat, [0.078 * S, 0.032 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Stepped Heatsink Head & Flared Bezel Housing (+Z)
    const headProfile = [
        [0, L.zHeadRear],
        [L.rBody * 0.96, L.zHeadRear],
        [L.rNeck, L.zHeadRear + 0.014 * S],
        [L.rNeck * 1.18, L.zHeadRear + 0.022 * S],
        [L.rNeck * 1.00, L.zHeadRear + 0.030 * S],
        [L.rNeck * 1.24, L.zHeadRear + 0.042 * S],
        [L.rNeck * 1.04, L.zHeadRear + 0.050 * S],
        [L.rNeck * 1.32, L.zHeadRear + 0.062 * S],
        [L.rBezel * 0.96, L.zHeadRear + 0.076 * S],
        [L.rBezel, L.zHeadFront - 0.014 * S],
        [L.rBezel * 0.95, L.zHeadFront],
        [L.rLens, L.zHeadFront],
        [L.rLens * 0.92, L.zHeadFront - 0.046 * S],
        [0, L.zHeadFront - 0.052 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeLatheProfile(headProfile, radSeg, null, 34), 0.14);
    const headMesh = markNamedPart(makeMesh('head_bezel_housing', headGeo, matBody));
    headMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(headMesh);
    headGeo.dispose();

    // Machined Brass Accent Ring on Bezel Shoulder
    const brassRingGeo = makeLatheProfile([
        [0, L.zHeadFront - 0.058 * S],
        [L.rBezel * 0.95, L.zHeadFront - 0.058 * S],
        [L.rBezel * 1.03, L.zHeadFront - 0.052 * S],
        [L.rBezel * 1.03, L.zHeadFront - 0.042 * S],
        [L.rBezel * 0.95, L.zHeadFront - 0.036 * S],
        [0, L.zHeadFront - 0.036 * S]
    ], radSeg, null, 36);
    const brassRing = markNamedPart(makeMesh('head_accent_ring', brassRingGeo, matBrass));
    brassRing.rotation.x = Math.PI * 0.5;
    animGroup.add(brassRing);
    brassRingGeo.dispose();

    // Steel Crenellated Strike Bezel Ring & 6 Perimeter Strike Teeth (Clear +Z Bore)
    const bezelRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLens, L.zHeadFront - 0.012 * S],
        [L.rBezel * 0.98, L.zHeadFront - 0.012 * S],
        [L.rBezel * 1.01, L.zHeadFront + 0.004 * S],
        [L.rLens * 1.02, L.zHeadFront + 0.004 * S],
        [L.rLens, L.zHeadFront - 0.012 * S]
    ], radSeg, null, 32), 0.16);
    const bezelRim = markNamedPart(makeMesh('bezel_steel_rim', bezelRimGeo, matSteel));
    bezelRim.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelRim);
    bezelRimGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.5));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rMid = (L.rBezel + L.rLens) * 0.5;
        const tooth = makeMesh(`bezel_strike_tooth_${i}`, toothGeo, matSteel);
        tooth.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, L.zHeadFront + 0.008 * S);
        tooth.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Deep Parabolic Reflector Dish (Inside Bezel)
    const reflGeo = makeLatheProfile([
        [0, L.emitterZ - 0.006 * S],
        [0.016 * S, L.emitterZ - 0.004 * S],
        [0.036 * S, L.emitterZ + 0.010 * S],
        [L.rLens * 0.96, L.lensZ - 0.006 * S],
        [L.rLens * 0.96, L.lensZ - 0.012 * S],
        [0, L.emitterZ - 0.012 * S]
    ], radSeg, null, 45);
    const reflectorMesh = markNamedPart(makeMesh('head_parabolic_reflector', reflGeo, matReflector));
    reflectorMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(reflectorMesh);
    reflGeo.dispose();

    // Core Pivot & Quad-Die Tactical LED Emitter (Standard core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.emitterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 1)));
    const emitterMesh = makeMesh('led_emitter_core', emitterGeo, matEmitter, false);
    emitterMesh.scale.set(1.0, 1.0, 0.55);
    corePivot.add(emitterMesh);
    emitterGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(0.022 * S, 0.004 * S, 6, 14);
    const emitterRing = makeMesh('led_emitter_bezel', emitterRingGeo, matBrass, false);
    corePivot.add(emitterRing);
    emitterRingGeo.dispose();

    // AR-Coated Optical Glass Lens
    const lensGeo = makeLatheProfile([
        [0, L.lensZ - 0.004 * S],
        [L.rLens * 0.97, L.lensZ - 0.004 * S],
        [L.rLens * 0.97, L.lensZ + 0.003 * S],
        [0, L.lensZ + 0.006 * S]
    ], radSeg, null, 45);
    const lensMesh = markNamedPart(makeMesh('bezel_glass_lens', lensGeo, matGlass, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // 3. Sculpted Tailcap, Shroud Ears, Status Bar & Ambidextrous Paddle Switch (-Z Back 3/4 Detail)
    const tailGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zTailRear],
        [L.rTail * 0.84, L.zTailRear],
        [L.rTail, L.zTailRear + 0.012 * S],
        [L.rTail * 1.04, L.zTailRear + 0.036 * S],
        [L.rTail * 0.94, L.zTailFront - 0.008 * S],
        [L.rBody * 0.95, L.zTailFront],
        [0, L.zTailFront]
    ], radSeg, null, 36), 0.12);
    const tailMesh = markNamedPart(makeMesh('tailcap_housing', tailGeo, matBody));
    tailMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Tailcap Shroud Ears (Left & Right Protective Guards)
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.034 * S, 0.005 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`tailcap_shroud_${sx > 0 ? 'l' : 'r'}`, earGeo, matBody);
        ear.position.set(sx * (L.rTail * 0.72), 0, L.zTailRear - 0.004 * S);
        animGroup.add(ear);
    }
    earGeo.dispose();

    // Rear Battery / Mode Status Indicator Bar (+Y Top of Tailcap)
    const statusHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.5));
    const statusHousing = makeMesh('tail_status_housing', statusHousingGeo, matSteel);
    statusHousing.position.set(0, L.rTail * 0.94, L.zTailRear + 0.032 * S);
    animGroup.add(statusHousing);
    statusHousingGeo.dispose();

    const statusLedGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.4);
    const statusLed = markNamedPart(makeMesh('tail_status_led', statusLedGeo, matStatus, false));
    statusLed.position.set(0, L.rTail * 0.94 + 0.006 * S, L.zTailRear + 0.032 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // Articulated Ambidextrous Tail Switch Pivot
    const tailSwitchPivot = markNamedPart(mountPivotAtLocal('tail_switch_pivot', animGroup, [0, 0, L.tailSwitchZ], {
        role: 'trigger_switch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 18] }
    }));
    const btnGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.022 * S, -0.012 * S],
        [0.024 * S, 0.002 * S],
        [0.020 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(16, 10), null, 38);
    const btnMesh = makeMesh('tail_rubber_button', btnGeo, matRubber);
    btnMesh.rotation.x = Math.PI * 0.5;
    tailSwitchPivot.add(btnMesh);
    btnGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`tail_paddle_${sx > 0 ? 'l' : 'r'}`, paddleGeo, matSteel);
        pad.position.set(sx * 0.034 * S, -0.018 * S, 0.004 * S);
        pad.rotation.z = sx * 0.24;
        tailSwitchPivot.add(pad);
    }
    paddleGeo.dispose();

    // 4. Optional Picatinny QD Rail Mount & Articulated Throw Lever (Structure Knob)
    let railGroup = null;
    if (L.hasRailMount) {
        railGroup = makeGroup('picatinny_rail_mount');
        const hw = L.railW * 0.5;
        const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw * 0.88, -0.026 * S],
            [hw * 0.88, -0.026 * S],
            [hw, 0.008 * S],
            [hw * 0.92, 0.022 * S],
            [-hw * 0.92, 0.022 * S],
            [-hw, 0.008 * S]
        ], L.railLen, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const saddleMesh = markNamedPart(makeMesh('rail_mount_saddle', saddleGeo, matBody));
        saddleMesh.position.set(0, L.railBaseY, L.railCenterZ);
        railGroup.add(saddleMesh);
        saddleGeo.dispose();

        // Recessed Top Picatinny Channel (Top-Down Detail)
        const channelGeo = makeRecessedPanel(L.railW * 0.86, 0.018 * S, L.railLen * 0.92, 0.010 * S, 0.010 * S, 0.003 * S, {
            upAxis: '+y'
        });
        const channelMesh = markNamedPart(makeMesh('rail_top_channel', channelGeo, matSteel));
        channelMesh.position.set(0, L.railBaseY + 0.024 * S, L.railCenterZ);
        railGroup.add(channelMesh);
        channelGeo.dispose();

        // Cross-Recoil Lugs & Hex Locking Bolts
        const lugGeo = makeRoundedBox(L.railW * 0.62, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.4);
        const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 6);
        for (const [idx, zOff] of [-0.055 * S, 0, 0.055 * S].entries()) {
            const lug = makeMesh(`rail_recoil_lug_${idx}`, lugGeo, matBrass);
            lug.position.set(0, L.railBaseY + 0.030 * S, L.railCenterZ + zOff);
            railGroup.add(lug);
            if (idx !== 1) {
                const bolt = makeMesh(`rail_hex_bolt_${idx}`, boltGeo, matSteel);
                bolt.rotation.z = Math.PI * 0.5;
                bolt.position.set(hw * 0.96, L.railBaseY + 0.004 * S, L.railCenterZ + zOff);
                railGroup.add(bolt);
            }
        }
        lugGeo.dispose();
        boltGeo.dispose();

        animGroup.add(markNamedPart(railGroup));

        // Articulated QD Throw Lever on -X Side
        const leverPivot = markNamedPart(mountPivotAtLocal('clamp_lever_pivot', animGroup, [
            -hw * 0.92, L.railBaseY + 0.004 * S, L.railCenterZ + 0.042 * S
        ], {
            role: 'clamp_lever', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
        }));
        const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.088 * S, 0.004 * S, 2, 2.5));
        const leverArm = makeMesh('qd_lever_arm', leverArmGeo, matSteel);
        leverArm.position.set(-0.006 * S, 0, -0.038 * S);
        leverPivot.add(leverArm);
        leverArmGeo.dispose();

        const leverTabGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const leverTab = makeMesh('qd_lever_latch', leverTabGeo, matBrass);
        leverTab.position.set(-0.012 * S, 0, -0.076 * S);
        leverPivot.add(leverTab);
        leverTabGeo.dispose();
    }

    // 5. Optional Asymmetric Side Laser Sight Pod & Pressure Cable (+X Flank, Structure Knob)
    let laserGroup = null;
    if (L.hasLaserPod) {
        laserGroup = makeGroup('laser_sight_pod');

        // Sculpted Bridge Connecting Main Body to Laser Pod
        const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.084 * S, 0.006 * S, 2, 2.5));
        const bridgeMesh = makeMesh('laser_bridge_mount', bridgeGeo, matSteel);
        bridgeMesh.position.set(L.rBody + 0.024 * S, L.podCenterY, L.podCenterZ);
        laserGroup.add(bridgeMesh);
        bridgeGeo.dispose();

        // Chamfered Laser Pod Housing
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podLen, 0.010 * S, 2, 2.65));
        const podMesh = markNamedPart(makeMesh('laser_pod_body', podGeo, matBody));
        podMesh.position.set(L.podCenterX, L.podCenterY, L.podCenterZ);
        laserGroup.add(podMesh);
        podGeo.dispose();

        // Front Laser Emitter Hood & Glowing Diode
        const podHoodGeo = makeLatheProfile([
            [0, -0.014 * S],
            [0.018 * S, -0.014 * S],
            [0.020 * S, 0.012 * S],
            [0.014 * S, 0.014 * S],
            [0, 0.014 * S]
        ], lodSeg(14, 8), null, 34);
        const podHood = makeMesh('laser_aperture_hood', podHoodGeo, matSteel);
        podHood.rotation.x = Math.PI * 0.5;
        podHood.position.set(L.podCenterX, L.podCenterY, L.podCenterZ + L.podLen * 0.5 + 0.004 * S);
        laserGroup.add(podHood);
        podHoodGeo.dispose();

        const diodeGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
        const diodeMesh = markNamedPart(makeMesh('laser_diode_lens', diodeGeo, matLaser, false));
        diodeMesh.position.set(L.podCenterX, L.podCenterY, L.podCenterZ + L.podLen * 0.5 + 0.016 * S);
        diodeMesh.scale.set(1.0, 1.0, 0.45);
        laserGroup.add(diodeMesh);
        diodeGeo.dispose();

        // Windage (+X) & Elevation (+Y) Zeroing Turrets
        const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.015 * S, 0.012 * S],
            [0.012 * S, 0.016 * S],
            [0, 0.016 * S]
        ], lodSeg(12, 8), null, 32), 0.14);
        const elevTurret = makeMesh('laser_turret_elev', turretGeo, matBrass);
        elevTurret.position.set(L.podCenterX, L.podCenterY + L.podH * 0.46, L.podCenterZ + 0.014 * S);
        laserGroup.add(elevTurret);

        const windTurret = makeMesh('laser_turret_wind', turretGeo, matBrass);
        windTurret.rotation.z = -Math.PI * 0.5;
        windTurret.position.set(L.podCenterX + L.podW * 0.46, L.podCenterY, L.podCenterZ + 0.014 * S);
        laserGroup.add(windTurret);
        turretGeo.dispose();

        // Braided Pressure-Switch Cable from Laser Pod Rear to Tailcap
        const cablePts = [
            [L.podCenterX, L.podCenterY - 0.008 * S, L.podCenterZ - L.podLen * 0.42],
            [L.podCenterX + 0.006 * S, -0.016 * S, L.zBodyRear + 0.025 * S],
            [L.rTail + 0.026 * S, -0.018 * S, L.zTailRear + 0.042 * S],
            [L.rTail * 0.72, -0.012 * S, L.zTailRear + 0.026 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.007 * S, 0.006 * S, 0.006 * S, 0.007 * S], lodSeg(16, 10), 8, {
            profile: 'round'
        });
        const cableMesh = markNamedPart(makeMesh('laser_pressure_cable', cableGeo, matRubber));
        laserGroup.add(cableMesh);
        cableGeo.dispose();

        animGroup.add(markNamedPart(laserGroup));
    }

    // 6. Standard Hardware Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.bezelFrontZ + 0.004 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });

    addAutoCollider([bodyMesh, headMesh, tailMesh], {
        name: 'col_light_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    if (railGroup) {
        addAutoCollider(railGroup, {
            name: 'col_light_rail', type: 'box', parentNode: animGroup, layer: 'equipment'
        });
    }
    if (laserGroup) {
        addAutoCollider(laserGroup, {
            name: 'col_light_laser', type: 'box', parentNode: animGroup, layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}