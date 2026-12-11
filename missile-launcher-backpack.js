// Asset: missile_launcher_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
// Articulation: pack_sway_pivot -> pouch_slide_pivot (prismatic) -> pod_lid_l/r_pivot + core_pivot

export const meta = {
    id: 'missile_launcher_backpack',
    name: 'Missile Launcher Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'deployable_salvo', 'openable_hatch'],
    sceneTags: ['backpack', 'missile_launcher', 'scifi', 'tactical', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_titan', 'cyber_navy'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        salvoCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSensorMast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.5, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Salvo Ready', values: { colorway: 'tactical_olive', strapMode: 'worn', salvoCount: 6, hasSensorMast: true, openAmount: 0.5, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Recon Pack', values: { colorway: 'tactical_olive', strapMode: 'tucked', salvoCount: 4, hasSensorMast: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Barrage Titan', values: { colorway: 'hazard_titan', strapMode: 'worn', salvoCount: 8, hasSensorMast: true, openAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Lock-On', values: { colorway: 'cyber_navy', strapMode: 'worn', salvoCount: 6, hasSensorMast: true, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Assault Pod', values: { colorway: 'hazard_titan', strapMode: 'tucked', salvoCount: 8, hasSensorMast: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_trooper_helmet', 'tactical_micro_missile', 'mecha_shoulder_cannon', 'thruster_exhaust_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        makeTorsoConformedStrap, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_titan', 'cyber_navy'], 'tactical_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const salvoCount = clampInt(options.salvoCount, 4, 8, 6);
    const hasSensorMast = options.hasSensorMast !== undefined ? Boolean(options.hasSensorMast) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.5);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, salvoCount, hasSensorMast, openAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_olive: { primary: '#4B5D4A', trim: '#2E343B', metal: '#B4BFC9', strap: '#4E3B2B', warhead: '#C93B4B', core: '#FF9E2C' },
        hazard_titan: { primary: '#D99B26', trim: '#2B3038', metal: '#9EA8B3', strap: '#3F352C', warhead: '#D43D2F', core: '#00E5FF' },
        cyber_navy: { primary: '#2C496E', trim: '#232830', metal: '#C2CDD8', strap: '#323842', warhead: '#FF4F79', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', {
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        fitClearance: 1.0
    });

    const perPodMissiles = Math.max(2, Math.round(salvoCount / 2));
    const L = strictLayout({
        S,
        perPodMissiles,
        mountZ: Math.max(0.028 * S, (clr.mountZ || 0.025) * S),
        swayPivotY: 0.14 * S,
        packW: 0.42 * S,
        packH: 0.44 * S,
        packD: 0.19 * S,
        podW: 0.175 * S,
        podH: 0.24 * S,
        podD: 0.17 * S,
        podOffsetX: 0.115 * S,
        slideMaxY: 0.12 * S,
        rMissile: 0.021 * S,
        rNozzle: 0.044 * S,
        rCanister: 0.042 * S,
        rLens: 0.026 * S,
        rBolt: 0.011 * S,
        strapHalfW: Math.min(0.16 * S, (clr.torsoHalfW || 0.17) * 0.85 * S)
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chassis_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matWarhead = makeMat('mat_warhead_cone', 'secondary_trim', {
        color: pal.warhead, roughness: 0.34, metalness: 0.12
    });
    const matGlass = makeMat('mat_sensor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22
    });
    const matCore = makeMat('mat_reactor_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_salvo_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A924';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - 10, 42);
            ctx.lineTo(i - 32, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`MK-${salvoCount} SALVO`, w * 0.5, h * 0.62, w - 36);
        ctx.fillStyle = '#E5A924';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CAUTION BLAST', w * 0.5, h * 0.84, w - 36);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.08 });

    const decalGauge = makeCanvasDecal('decal_telemetry_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8FA3B8';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, Math.PI * 0.8, Math.PI * 1.9);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RDY', cx, cy + 4, rad * 1.3);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.10,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15, nightEmissive: pal.core, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_chassis_trim) matByName.mat_chassis_trim.color.set(p.trim);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_warhead_cone) matByName.mat_warhead_cone.color.set(p.warhead);
        if (matByName.mat_reactor_core) {
            matByName.mat_reactor_core.color.set(p.core);
            setDayEmissive(matByName.mat_reactor_core, p.core, 0.25);
            setNightEmissive(matByName.mat_reactor_core, p.core, 1.45);
        }
    });

    // --- Back Mounting Plate & Harness Straps (Mounted on animGroup at z = 0) ---
    const mountPlate = markNamedPart(makeMesh('back_mount_plate', makeRoundedBox(L.packW * 0.78, L.packH * 0.84, 0.036 * S, 0.012 * S, 2, 2.4), matTrim));
    mountPlate.position.set(0, 0.0, 0.018 * S);
    animGroup.add(mountPlate);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pad = makeMesh(`lumbar_cushion_${tag}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.3), matStrap);
        pad.position.set(sgn * 0.095 * S, -0.09 * S, 0.004 * S);
        animGroup.add(pad);

        const upperClasp = makeMesh(`harness_clasp_top_${tag}`, makeRoundedBox(0.052 * S, 0.044 * S, 0.034 * S, 0.009 * S, 2, 2.4), matMetal);
        upperClasp.position.set(sgn * L.strapHalfW, 0.15 * S, 0.022 * S);
        const lowerClasp = makeMesh(`harness_clasp_bot_${tag}`, makeRoundedBox(0.048 * S, 0.040 * S, 0.032 * S, 0.008 * S, 2, 2.4), matMetal);
        lowerClasp.position.set(sgn * L.strapHalfW, -0.14 * S, 0.022 * S);
        animGroup.add(upperClasp, lowerClasp);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapHalfW, 0.145 * S, 0.018 * S],
                [sgn * L.strapHalfW, -0.135 * S, 0.018 * S],
                { mode: 'over_shoulder', strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: true, zeroOrigin: false }
            );
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matStrap));
            animGroup.add(strapMesh);
        } else {
            const tuckedLoop = makeMesh(`tucked_strap_${tag}`, makeRoundedBox(0.044 * S, 0.24 * S, 0.016 * S, 0.006 * S, 2, 2.3), matStrap);
            tuckedLoop.position.set(sgn * L.strapHalfW, 0.005 * S, 0.024 * S);
            animGroup.add(tuckedLoop);
        }
        void idx;
    }

    // --- Primary Sway Pivot (Strict -4 deg X cap prevents torso clip) ---
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.mountZ], {
        role: 'backpack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const chassisCenterY = -0.14 * S;
    const chassisCenterZ = L.packD * 0.5 + 0.008 * S;

    const mainHousing = markNamedPart(makeMesh('pack_main_housing', makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.35, 1.07), matArmor));
    mainHousing.position.set(0, chassisCenterY, chassisCenterZ);
    packSwayPivot.add(mainHousing);

    const lowerSkirt = makeMesh('pack_lower_skirt', makeRoundedBox(L.packW * 0.86, 0.095 * S, L.packD * 0.88, 0.018 * S, 2, 2.3), matTrim);
    lowerSkirt.position.set(0, chassisCenterY - L.packH * 0.44, chassisCenterZ - 0.006 * S);
    packSwayPivot.add(lowerSkirt);

    // Outer +Z recessed armor bay & hazard decal plate
    const outerRecess = markNamedPart(makeMesh('pack_outer_recess', makeRecessedPanel(L.packW * 0.72, L.packH * 0.46, 0.036 * S, 0.026 * S, 0.018 * S, 0.006 * S, { face: '+z' }), matTrim));
    outerRecess.position.set(0, chassisCenterY - 0.075 * S, chassisCenterZ + L.packD * 0.5 + 0.004 * S);
    packSwayPivot.add(outerRecess);

    const hazardPlate = markNamedPart(makeMesh('pack_hazard_plate', makeRoundedBox(L.packW * 0.54, 0.145 * S, 0.018 * S, 0.006 * S, 2, 2.2), matArmor));
    hazardPlate.position.set(0, chassisCenterY - 0.075 * S, chassisCenterZ + L.packD * 0.5 + 0.024 * S);
    packSwayPivot.add(hazardPlate);
    mountSurfaceDecal('salvo_hazard_decal', hazardPlate, decalHazard, [L.packW * 0.48, 0.125 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Upper central telemetry bezel + circular gauge decal
    const dialBezel = makeMesh('telemetry_dial_bezel', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.012 * S], [0.040 * S, 0.020 * S], [0, 0.020 * S]
    ], 18), matMetal);
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(0, chassisCenterY + 0.105 * S, chassisCenterZ + L.packD * 0.5 - 0.002 * S);
    packSwayPivot.add(dialBezel);
    mountSurfaceDecal('telemetry_dial_decal', dialBezel, decalGauge, [0.070 * S, 0.070 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: packSwayPivot
    });

    // Central Energy Core Pivot (core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, chassisCenterY + 0.018 * S, chassisCenterZ + L.packD * 0.5 + 0.016 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRing = makeMesh('reactor_core_ring', makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.040 * S, 0.004 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]
    ], 16), matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    const coreCrystal = makeMesh('reactor_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    coreCrystal.position.set(0, 0, 0.010 * S);
    corePivot.add(coreRing, coreCrystal);

    // Corner chassis bolts & top carry handle
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`chassis_bolt_${sx < 0 ? 'l' : 'r'}_${sy < 0 ? 'b' : 't'}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6), matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * (L.packW * 0.41), chassisCenterY + sy * (L.packH * 0.39), chassisCenterZ + L.packD * 0.5 + 0.002 * S);
            packSwayPivot.add(bolt);
        }
    }

    const carryHandle = makeMesh('top_carry_handle', makeTaperedTube([
        [-0.065 * S, chassisCenterY + L.packH * 0.46, chassisCenterZ + 0.02 * S],
        [-0.052 * S, chassisCenterY + L.packH * 0.56, chassisCenterZ + 0.02 * S],
        [0.052 * S, chassisCenterY + L.packH * 0.56, chassisCenterZ + 0.02 * S],
        [0.065 * S, chassisCenterY + L.packH * 0.46, chassisCenterZ + 0.02 * S]
    ], 0.012 * S, 12, 8), matMetal);
    packSwayPivot.add(carryHandle);

    // Bottom twin stabilizer thruster nozzles
    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.72, 0], [L.rNozzle * 0.85, -0.032 * S],
        [L.rNozzle, -0.072 * S], [L.rNozzle * 0.78, -0.072 * S], [0, -0.048 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const nozzle = markNamedPart(makeMesh(`thruster_nozzle_${tag}`, nozzleGeo, matMetal));
        nozzle.position.set(sgn * 0.115 * S, chassisCenterY - L.packH * 0.48, chassisCenterZ + 0.01 * S);
        nozzle.rotation.set(0.18, 0, sgn * 0.12);
        packSwayPivot.add(nozzle);

        const glowCore = makeMesh(`thruster_glow_${tag}`, new THREE.CylinderGeometry(L.rNozzle * 0.58, L.rNozzle * 0.45, 0.014 * S, 12), matCore, false);
        glowCore.position.set(0, -0.056 * S, 0);
        nozzle.add(glowCore);

        addSocket(`thruster_fx_${tag}`, nozzle, [0, -0.078 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }

    // --- Hero Asymmetry: Right (+X) Propellant Canister + Pressure Hose ---
    const canisterX = L.packW * 0.5 + L.rCanister * 0.82;
    const canisterY = chassisCenterY - 0.03 * S;
    const canisterZ = chassisCenterZ - 0.01 * S;
    const canisterGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rCanister * 0.82, -0.12 * S], [L.rCanister, -0.095 * S],
        [L.rCanister, 0.095 * S], [L.rCanister * 0.78, 0.12 * S], [L.rCanister * 0.45, 0.135 * S], [0, 0.135 * S]
    ], 16);
    const canisterMesh = markNamedPart(makeMesh('propellant_canister_r', canisterGeo, matWarhead));
    canisterMesh.position.set(canisterX, canisterY, canisterZ);
    packSwayPivot.add(canisterMesh);

    for (const cy of [-0.065 * S, 0.065 * S]) {
        const clampBand = makeMesh(`canister_clamp_${cy < 0 ? 'b' : 't'}`, makeRoundedBox(L.rCanister * 2.25, 0.022 * S, L.rCanister * 2.15, 0.006 * S, 2, 2.3), matMetal);
        clampBand.position.set(canisterX - 0.012 * S, canisterY + cy, canisterZ);
        packSwayPivot.add(clampBand);
    }

    const fuelHose = makeMesh('propellant_hose_r', makeTaperedTube([
        [canisterX, canisterY + 0.125 * S, canisterZ],
        [canisterX + 0.015 * S, canisterY + 0.175 * S, canisterZ - 0.01 * S],
        [L.packW * 0.46, canisterY + 0.165 * S, canisterZ - 0.02 * S]
    ], 0.011 * S, 10, 8), matTrim);
    packSwayPivot.add(fuelHose);

    // --- Hero Asymmetry: Left (-X) Target-Acquisition Sensor Mast (Clear of Left Pod Lid) ---
    if (hasSensorMast) {
        const mastBaseX = -L.packW * 0.5 - 0.012 * S;
        const mastHeadX = -L.packW * 0.5 - 0.068 * S;
        const mastBaseY = chassisCenterY + 0.06 * S;
        const mastHeadY = chassisCenterY + L.packH * 0.5 + 0.19 * S;
        const mastZ = chassisCenterZ - 0.015 * S;

        const mastBracket = makeMesh('sensor_mast_bracket', makeRoundedBox(0.048 * S, 0.085 * S, 0.065 * S, 0.010 * S, 2, 2.3), matTrim);
        mastBracket.position.set(mastBaseX - 0.012 * S, mastBaseY, mastZ);
        packSwayPivot.add(mastBracket);

        makeStrutBetween('sensor_mast_arm', [mastBaseX - 0.014 * S, mastBaseY + 0.02 * S, mastZ], [mastHeadX, mastHeadY - 0.02 * S, mastZ], [0.016 * S, 0.013 * S], matMetal, {
            embed: 0.016 * S, parent: packSwayPivot
        });

        const sensorHead = markNamedPart(makeMesh('sensor_lidar_head', makeRoundedBox(0.088 * S, 0.076 * S, 0.092 * S, 0.016 * S, 2, 2.4), matArmor));
        sensorHead.position.set(mastHeadX, mastHeadY, mastZ + 0.012 * S);
        packSwayPivot.add(sensorHead);

        const lensBezel = makeMesh('sensor_lens_bezel', makeLatheProfile([
            [0, 0], [L.rLens * 1.28, 0], [L.rLens * 1.28, 0.018 * S], [L.rLens * 1.05, 0.022 * S], [0, 0.022 * S]
        ], 16), matMetal);
        lensBezel.rotation.x = Math.PI * 0.5;
        lensBezel.position.set(mastHeadX, mastHeadY, mastZ + 0.054 * S);
        packSwayPivot.add(lensBezel);

        const lensDome = makeMesh('sensor_lens_glass', new THREE.SphereGeometry(L.rLens * 0.92, 14, 10), matGlass);
        lensDome.scale.set(1, 1, 0.55);
        lensDome.position.set(mastHeadX, mastHeadY, mastZ + 0.066 * S);
        packSwayPivot.add(lensDome);

        const sensorLed = makeMesh('sensor_status_led', makeRoundedBox(0.024 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2), matCore, false);
        sensorLed.position.set(mastHeadX + 0.022 * S, mastHeadY + 0.026 * S, mastZ + 0.056 * S);
        packSwayPivot.add(sensorLed);

        const antennaWhip = makeMesh('comms_antenna_whip', makeTaperedTube([
            [mastHeadX - 0.024 * S, mastHeadY + 0.032 * S, mastZ - 0.012 * S],
            [mastHeadX - 0.032 * S, mastHeadY + 0.145 * S, mastZ - 0.026 * S],
            [mastHeadX - 0.042 * S, mastHeadY + 0.245 * S, mastZ - 0.038 * S]
        ], [0.008 * S, 0.005 * S, 0.0025 * S], 10, 6), matMetal);
        packSwayPivot.add(antennaWhip);

        addCollider({
            name: 'col_sensor_mast', type: 'capsule', parentNode: packSwayPivot,
            center: [mastHeadX, (mastBaseY + mastHeadY) * 0.5 + 0.04 * S, mastZ],
            radius: 0.055 * S, height: 0.34 * S, axis: 'y', layer: 'equipment'
        });
    }

    // --- Prismatic Salvo Elevator Rack (pouch_slide_pivot) ---
    const slidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, chassisCenterY + L.packH * 0.22, chassisCenterZ - 0.004 * S], {
        role: 'salvo_elevator', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideMaxY] }, defaultOpenRatio: openAmount
    }));
    const slideOffset = makeOffsetGroup(slidePivot, 'pouch_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.slideMaxY, 0] });

    const rackBridge = makeMesh('salvo_rack_bridge', makeRoundedBox(L.packW * 0.86, 0.075 * S, L.podD * 0.72, 0.014 * S, 2, 2.3), matTrim);
    rackBridge.position.set(0, 0.02 * S, 0);
    slideOffset.add(rackBridge);

    // Guide rails embedding deep into main housing even at 100% extension
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`elevator_rail_${sgn < 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.24 * S, 0.028 * S, 0.005 * S, 2, 2.2), matMetal);
        rail.position.set(sgn * 0.095 * S, -0.075 * S, -0.032 * S);
        slideOffset.add(rail);
    }

    const missileGeo = makeLatheProfile([
        [0, 0], [L.rMissile, 0], [L.rMissile, 0.095 * S], [L.rMissile * 0.86, 0.115 * S], [0, 0.115 * S]
    ], 12);
    const warheadGeo = makeLatheProfile([
        [0, 0.110 * S], [L.rMissile * 0.88, 0.110 * S], [L.rMissile * 0.62, 0.148 * S],
        [L.rMissile * 0.24, 0.168 * S], [0, 0.174 * S]
    ], 12);

    // Twin Missile Salvo Pods (Back-Mount Handedness: -X = _l_, +X = _r_)
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.podOffsetX;
        const py = 0.085 * S;

        const podBox = markNamedPart(makeMesh(`missile_pod_${tag}`, makeRoundedBox(L.podW, L.podH, L.podD, 0.020 * S, 2, 2.35), matArmor));
        podBox.position.set(px, py, 0);
        slideOffset.add(podBox);

        const podBay = makeMesh(`missile_bay_recess_${tag}`, makeRecessedPanel(L.podW * 0.84, 0.042 * S, L.podD * 0.82, 0.016 * S, 0.024 * S, 0.004 * S, { face: '+y' }), matTrim);
        podBay.position.set(px, py + L.podH * 0.5 - 0.012 * S, 0);
        slideOffset.add(podBay);

        const cheekPlate = makeMesh(`pod_cheek_plate_${tag}`, makeRoundedBox(0.022 * S, L.podH * 0.72, L.podD * 0.74, 0.006 * S, 2, 2.3), matTrim);
        cheekPlate.position.set(px + sgn * (L.podW * 0.5 + 0.004 * S), py, 0);
        slideOffset.add(cheekPlate);

        // Micro-missiles grid inside each pod (2x2 for 4, 2x3 for 6, 2x4 for 8)
        const cols = 2;
        const rows = Math.max(2, Math.round(L.perPodMissiles / cols));
        const spanX = L.podW * 0.44;
        const spanZ = L.podD * 0.44;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const idx = r * cols + c;
                if (idx >= L.perPodMissiles) continue;
                const mx = px + (cols === 1 ? 0 : (c / (cols - 1) - 0.5) * spanX);
                const mz = rows === 1 ? 0 : (r / (rows - 1) - 0.5) * spanZ;
                const mBody = makeMesh(`missile_body_${tag}_${idx + 1}`, missileGeo, matMetal);
                mBody.position.set(mx, py + L.podH * 0.08, mz);
                const mCone = makeMesh(`missile_warhead_${tag}_${idx + 1}`, warheadGeo, matWarhead);
                mCone.position.set(mx, py + L.podH * 0.08, mz);
                slideOffset.add(mBody, mCone);
            }
        }

        // Hinged Armored Blast Door at upper-rear (-Z) rim (opens via -X rotation)
        const lidPivot = markNamedPart(mountPivotAtLocal(`pod_lid_${tag}_pivot`, slideOffset, [px, py + L.podH * 0.5 + 0.004 * S, -L.podD * 0.44], {
            role: 'missile_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const lidOffset = makeOffsetGroup(lidPivot, `pod_lid_${tag}_offset`, { rot: [-openAmount * 1.65, 0, 0], pos: [0, 0, 0] });

        const lidCap = markNamedPart(makeMesh(`pod_lid_cap_${tag}`, makeRoundedBox(L.podW * 0.96, 0.032 * S, L.podD * 0.96, 0.009 * S, 2, 2.3), matArmor));
        lidCap.position.set(0, 0.016 * S, L.podD * 0.44);
        const lidLatch = makeMesh(`pod_lid_latch_${tag}`, makeRoundedBox(0.052 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.2), matMetal);
        lidLatch.position.set(0, 0.018 * S, L.podD * 0.90);
        const hingePin = makeMesh(`pod_hinge_pin_${tag}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.podW * 0.72, 8), matMetal);
        hingePin.rotation.z = Math.PI * 0.5;
        lidOffset.add(lidCap, lidLatch, hingePin);

        addSocket(`muzzle_salvo_${tag}`, slideOffset, [px, py + L.podH * 0.5 + 0.03 * S, 0], [-Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_muzzle', 'projectile']
        });
    }

    // --- Mandatory Attach Socket & Analytical Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });

    addCollider({
        name: 'col_pack_chassis', type: 'box', parentNode: packSwayPivot,
        center: [0, chassisCenterY, chassisCenterZ],
        halfExtents: [L.packW * 0.52, L.packH * 0.52, L.packD * 0.55], layer: 'equipment'
    });
    addCollider({
        name: 'col_salvo_rack', type: 'box', parentNode: slidePivot,
        center: [0, 0.085 * S + openAmount * L.slideMaxY, 0],
        halfExtents: [L.podOffsetX + L.podW * 0.52, L.podH * 0.55, L.podD * 0.54], layer: 'equipment'
    });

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