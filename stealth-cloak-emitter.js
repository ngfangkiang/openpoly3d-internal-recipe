// Asset: stealth_cloak_emitter | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Conformed back-mount harness, hinged iris shrouds, prismatic capacitor core, articulated phase fins

export const meta = {
    id: 'stealth_cloak_emitter',
    name: 'Stealth Cloak Emitter',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'deployable_emitter', 'cloak_field_active'],
    sceneTags: ['scifi', 'stealth', 'cyberpunk', 'wearable', 'backpack', 'gadget', 'emitter', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_phantom', options: ['obsidian_phantom', 'arctic_ghost', 'cyber_onyx'] },
        accentColor: { type: 'color', group: 'style', default: '#00E5FF' },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        emitterFins: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Phantom Standby',
            values: { colorway: 'obsidian_phantom', accentColor: '#00E5FF', strapMode: 'worn', emitterFins: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Compact',
            values: { colorway: 'obsidian_phantom', accentColor: '#00E5FF', strapMode: 'tucked', emitterFins: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full Cloak Array',
            values: { colorway: 'cyber_onyx', accentColor: '#FF3B6B', strapMode: 'worn', emitterFins: true, openAmount: 1.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Cloak',
            values: { colorway: 'obsidian_phantom', accentColor: '#00E5FF', strapMode: 'worn', emitterFins: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Arctic Recon Pod',
            values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', strapMode: 'tucked', emitterFins: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_cyber_agent', 'thermal_recon_visor', 'emp_disruptor_pistol', 'holo_decoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_phantom', 'arctic_ghost', 'cyber_onyx'], 'obsidian_phantom');
    const accentColor = resolveHex(options.accentColor, '#00E5FF');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const emitterFins = options.emitterFins !== undefined ? Boolean(options.emitterFins) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, strapMode, emitterFins, openAmount, nightMode, scale: S });

    const PALETTES = {
        obsidian_phantom: { chassis: '#3A414A', trim: '#252A31', metal: '#8E9AA8', brass: '#D4A24C', lens: '#8FD3F4' },
        arctic_ghost: { chassis: '#DCE4EC', trim: '#47515E', metal: '#B8C4D0', brass: '#C9974A', lens: '#A6E1FA' },
        cyber_onyx: { chassis: '#2E333B', trim: '#1D2128', metal: '#6E7987', brass: '#D4A24C', lens: '#7AC7F5' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_phantom;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        bodyW: 0.34 * S,
        bodyH: 0.40 * S,
        bodyD: 0.13 * S,
        mountPadD: 0.026 * S,
        packPivotY: 0.02 * S,
        packPivotZ: 0.032 * S,
        chassisZ: 0.068 * S,
        bayW: 0.21 * S,
        bayH: 0.21 * S,
        bayD: 0.044 * S,
        coreZ: 0.128 * S,
        rCore: 0.048 * S,
        rLens: 0.068 * S,
        rGimbal: 0.078 * S,
        shroudHingeY: 0.118 * S,
        shroudHingeZ: 0.140 * S,
        shroudW: 0.20 * S,
        shroudH: 0.115 * S,
        shroudD: 0.024 * S,
        slideBaseY: 0.165 * S,
        slideZ: 0.062 * S,
        slideW: 0.155 * S,
        slideH: 0.088 * S,
        slideD: 0.074 * S,
        slideTravel: 0.078 * S,
        finAttachX: 0.166 * S,
        finAttachZ: 0.078 * S,
        finLen: 0.22 * S,
        finH: 0.16 * S,
        finThick: 0.024 * S,
        strapX: Math.min(0.145 * S, (clr.torsoHalfW || 0.16) * 0.84 * S),
        strapTopY: 0.155 * S,
        strapBotY: -0.145 * S,
        rCell: 0.026 * S,
        rMast: 0.008 * S
    });

    const matChassis = makeMat('mat_emitter_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.46, metalness: 0.14,
        microKind: 'carbon_weave', normalScale: 0.38, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber', normalScale: 0.34, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_emitter_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', normalScale: 0.24
    });
    const matBrass = makeMat('mat_emitter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal', normalScale: 0.20
    });
    const matLens = makeMat('mat_emitter_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_emitter_core', 'emissive_core', {
        color: accentColor, roughness: 0.14, metalness: 0.10,
        emissive: accentColor, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: accentColor, dayEmissiveIntensity: 0.35,
        nightEmissive: accentColor, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.25] });

    const matDecalStatus = makeCanvasDecal('mat_decal_status', (ctx, w, h) => {
        ctx.fillStyle = '#141921';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = accentColor;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CLOAK MK-IV', w * 0.5, 52, w - 32);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('PHASE OPTICS', w * 0.5, 86, w - 32);
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 24 + (i / 24) * (w - 48);
            const py = 148 + Math.sin((i / 24) * Math.PI * 4) * 26;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        for (let b = 0; b < 5; b++) {
            ctx.fillStyle = b < 4 ? accentColor : '#3A4654';
            ctx.fillRect(28 + b * 42, 200, 30, 28);
        }
    }, {
        size: 256, roughness: 0.22, metalness: 0.08, transparent: false,
        dayEmissive: accentColor, dayEmissiveIntensity: 0.22,
        nightEmissive: accentColor, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matDecalDial = makeCanvasDecal('mat_decal_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 6;
        for (let a = 0; a < 8; a++) {
            const ang = (a / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.22, cy + Math.sin(ang) * h * 0.22);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.36, cy + Math.sin(ang) * h * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = accentColor;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('98%', cx, cy + 10, w * 0.46);
    }, {
        size: 256, roughness: 0.24, metalness: 0.12, clipCircle: true,
        dayEmissive: accentColor, dayEmissiveIntensity: 0.18,
        nightEmissive: accentColor, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_phantom;
        const acc = rHex(applied.accentColor, '#00E5FF');
        if (matByName.mat_emitter_chassis) matByName.mat_emitter_chassis.color.set(p.chassis);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        if (matByName.mat_emitter_hardware) matByName.mat_emitter_hardware.color.set(p.metal);
        if (matByName.mat_emitter_brass) matByName.mat_emitter_brass.color.set(p.brass);
        if (matByName.mat_emitter_lens) matByName.mat_emitter_lens.color.set(p.lens);
        if (matByName.mat_emitter_core) {
            matByName.mat_emitter_core.color.set(acc);
            setDayEmissive(matByName.mat_emitter_core, acc, 0.35);
            setNightEmissive(matByName.mat_emitter_core, acc, 1.5);
        }
        if (matByName.mat_decal_status) {
            setDayEmissive(matByName.mat_decal_status, acc, 0.22);
            setNightEmissive(matByName.mat_decal_status, acc, 0.85);
        }
        if (matByName.mat_decal_dial) {
            setDayEmissive(matByName.mat_decal_dial, acc, 0.18);
            setNightEmissive(matByName.mat_decal_dial, acc, 0.72);
        }
    });

    // 1. Static Back-Mount Cradle & Harness on animGroup (mounting face at z = 0 facing -Z)
    const mountPlate = markNamedPart(makeMesh(
        'mount_backplate',
        makeRoundedBox(0.24 * S, 0.30 * S, L.mountPadD, 0.010 * S, 2, 2.4),
        matTrim
    ));
    mountPlate.position.set(0, 0, L.mountPadD * 0.5);
    animGroup.add(mountPlate);

    for (const [idx, yPos] of [0.11 * S, -0.11 * S].entries()) {
        const dockRail = makeMesh(
            `mount_dock_rail_${idx + 1}`,
            makeRoundedBox(0.27 * S, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.3),
            matHardware
        );
        dockRail.position.set(0, yPos, 0.022 * S);
        animGroup.add(dockRail);
    }

    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const anchorTop = makeMesh(`harness_clasp_top_${tag}`, makeRoundedBox(0.044 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3), matHardware);
        anchorTop.position.set(sgn * L.strapX, L.strapTopY, 0.018 * S);
        const anchorBot = makeMesh(`harness_clasp_bot_${tag}`, makeRoundedBox(0.044 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3), matHardware);
        anchorBot.position.set(sgn * L.strapX, L.strapBotY, 0.018 * S);
        animGroup.add(anchorTop, anchorBot);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapX, L.strapTopY, 0.016 * S],
                [sgn * L.strapX, L.strapBotY, 0.016 * S],
                { mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: true }
            );
            const strapMesh = makeMesh(`harness_strap_${tag}`, strapGeo, matTrim);
            animGroup.add(strapMesh);
        } else {
            const stowedLoop = makeMesh(
                `harness_tucked_clip_${sIdx + 1}`,
                makeRoundedBox(0.034 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.3),
                matBrass
            );
            stowedLoop.position.set(sgn * L.strapX, 0.0, 0.018 * S);
            animGroup.add(stowedLoop);
        }
    }

    // 2. Primary Sway Pivot (strict -4 deg negative X cap prevents WEARABLE_BACK_CLIP)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packPivotY, L.packPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main sculpted stealth octagonal housing
    const octW = L.bodyW * 0.5;
    const octH = L.bodyH * 0.5;
    const octCut = 0.056 * S;
    const octPts = [
        [-octW + octCut, -octH],
        [octW - octCut, -octH],
        [octW, -octH + octCut],
        [octW, octH - octCut],
        [octW - octCut, octH],
        [-octW + octCut, octH],
        [-octW, octH - octCut],
        [-octW, -octH + octCut]
    ];
    const mainBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.bodyD, 0.014 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.010 * S, creaseDeg: 38
    }), 0.14);
    const mainBody = markNamedPart(makeMesh('emitter_chassis_body', mainBodyGeo, matChassis));
    mainBody.position.set(0, 0, L.chassisZ);
    packSwayPivot.add(mainBody);

    // Secondary dorsal spine bridge connecting chassis to backplate
    const spineBridge = makeMesh('emitter_spine_bridge', makeRoundedBox(0.18 * S, 0.28 * S, 0.052 * S, 0.012 * S, 2, 2.4), matTrim);
    spineBridge.position.set(0, 0, 0.018 * S);
    packSwayPivot.add(spineBridge);

    // Recessed optical emitter bay on +Z outer face (strictly proud of chassis front)
    const emitterBay = markNamedPart(makeMesh(
        'emitter_optical_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.024 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' }),
        matTrim
    ));
    emitterBay.position.set(0, 0, L.chassisZ + L.bodyD * 0.5 + 0.012 * S);
    packSwayPivot.add(emitterBay);

    // Corner armor bumpers & chunky 1.5x hex rivets
    for (const [bIdx, pos] of [
        [-0.125 * S, 0.155 * S], [0.125 * S, 0.155 * S],
        [-0.125 * S, -0.155 * S], [0.125 * S, -0.155 * S]
    ].entries()) {
        const bumper = makeMesh(
            `chassis_bumper_${bIdx + 1}`,
            makeRoundedBox(0.068 * S, 0.054 * S, 0.095 * S, 0.012 * S, 2, 2.4),
            matTrim
        );
        bumper.position.set(pos[0], pos[1], L.chassisZ + 0.008 * S);
        packSwayPivot.add(bumper);

        const rivet = makeMesh(
            `chassis_rivet_${bIdx + 1}`,
            new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6),
            matHardware
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(pos[0] * 0.92, pos[1] * 0.92, L.chassisZ + L.bodyD * 0.5 + 0.006 * S);
        packSwayPivot.add(rivet);
    }

    // Bottom exhaust vent louver assembly (details underside & back_34)
    const lowerVentHousing = makeMesh('emitter_lower_vent', makeRoundedBox(0.18 * S, 0.044 * S, 0.088 * S, 0.010 * S, 2, 2.4), matHardware);
    lowerVentHousing.position.set(0, -L.bodyH * 0.5 - 0.010 * S, L.chassisZ - 0.004 * S);
    packSwayPivot.add(lowerVentHousing);
    for (let v = 0; v < 3; v++) {
        const louver = makeMesh(`emitter_vent_slat_${v + 1}`, makeRoundedBox(0.14 * S, 0.008 * S, 0.018 * S, 0.002 * S, 2, 2.2), matBrass);
        louver.position.set(0, -L.bodyH * 0.5 - 0.028 * S, L.chassisZ - 0.024 * S + v * 0.022 * S);
        packSwayPivot.add(louver);
    }

    // 3. Central Refractive Energy Core Pivot (`core_pivot` hardware contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, 0, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystal = makeMesh('cloak_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    const coreHaloRing = makeMesh('cloak_core_ring', new THREE.TorusGeometry(L.rGimbal * 0.78, 0.008 * S, 8, lodSeg(20, 12)), matCore, false);
    const gimbalRing = makeMesh('cloak_gimbal_ring', new THREE.TorusGeometry(L.rGimbal, 0.012 * S, 8, lodSeg(24, 14)), matHardware);
    corePivot.add(coreCrystal, coreHaloRing, gimbalRing);

    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        const spoke = makeMesh(`cloak_gimbal_spoke_${k + 1}`, makeRoundedBox(0.016 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.2), matBrass);
        spoke.position.set(Math.cos(ang) * L.rGimbal * 0.84, Math.sin(ang) * L.rGimbal * 0.84, 0.004 * S);
        spoke.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(spoke);
    }

    // Closed glossy refractive glass dome lens mounted over the core bay
    const lensDomePts = [
        [0, 0],
        [L.rLens, 0],
        [L.rLens * 0.94, 0.018 * S],
        [L.rLens * 0.68, 0.034 * S],
        [L.rLens * 0.30, 0.042 * S],
        [0, 0.045 * S]
    ];
    const lensDome = makeMesh('cloak_refractive_lens', makeLatheProfile(lensDomePts, lodSeg(24, 14)), matLens, false);
    lensDome.rotation.x = Math.PI * 0.5;
    lensDome.position.set(0, 0, L.coreZ + 0.012 * S);
    packSwayPivot.add(lensDome);

    // 4. Articulated Upper & Lower Armored Iris Shrouds (`lid_pivot` + `shroud_bot_pivot`)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packSwayPivot, [0, L.shroudHingeY, L.shroudHingeZ], {
        role: 'shroud_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

    const lidHingeBar = makeMesh('lid_hinge_bar', makeRoundedBox(L.shroudW * 0.86, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.3), matHardware);
    lidHingeBar.position.set(0, 0, -0.006 * S);
    const lidPlate = markNamedPart(makeMesh('lid_shroud_plate', makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.008 * S, 2, 2.4, 0.88), matChassis));
    lidPlate.position.set(0, -L.shroudH * 0.46, 0.018 * S);
    const lidAccentStrip = makeMesh('lid_accent_strip', makeRoundedBox(L.shroudW * 0.56, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.2), matCore, false);
    lidAccentStrip.position.set(0, -L.shroudH * 0.74, 0.029 * S);
    lidOpenOffset.add(lidHingeBar, lidPlate, lidAccentStrip);

    const shroudBotPivot = markNamedPart(mountPivotAtLocal('shroud_bot_pivot', packSwayPivot, [0, -L.shroudHingeY, L.shroudHingeZ], {
        role: 'shroud_lower', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 75] }, defaultOpenRatio: openAmount
    }));
    const shroudBotOffset = makeOffsetGroup(shroudBotPivot, 'shroud_bot_offset', { rot: [openAmount * 0.95, 0, 0] });

    const botHingeBar = makeMesh('shroud_bot_hinge_bar', makeRoundedBox(L.shroudW * 0.86, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.3), matHardware);
    botHingeBar.position.set(0, 0, -0.006 * S);
    const botPlate = markNamedPart(makeMesh('shroud_bot_plate', makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.008 * S, 2, 2.4, 0.88), matChassis));
    botPlate.rotation.z = Math.PI;
    botPlate.position.set(0, L.shroudH * 0.46, 0.018 * S);
    const botAccentStrip = makeMesh('shroud_bot_accent', makeRoundedBox(L.shroudW * 0.56, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.2), matCore, false);
    botAccentStrip.position.set(0, L.shroudH * 0.74, 0.029 * S);
    shroudBotOffset.add(botHingeBar, botPlate, botAccentStrip);

    // 5. Prismatic Pop-Up Quantum Capacitor Heat-Sink (`pouch_slide_pivot`)
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.slideBaseY, L.slideZ], {
        role: 'capacitor_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideTravel] }, defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * L.slideTravel, 0]
    });

    const capCore = makeMesh('capacitor_slide_core', makeRoundedBox(L.slideW, L.slideH, L.slideD, 0.010 * S, 2, 2.4), matTrim);
    capCore.position.set(0, 0.012 * S, 0);
    const capTopCap = makeMesh('capacitor_top_cap', makeRoundedBox(L.slideW + 0.014 * S, 0.022 * S, L.slideD + 0.012 * S, 0.008 * S, 2, 2.4), matChassis);
    capTopCap.position.set(0, 0.058 * S, 0);
    const capGlowBar = makeMesh('capacitor_charge_bar', makeRoundedBox(L.slideW * 0.68, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.2), matCore, false);
    capGlowBar.position.set(0, 0.058 * S, (L.slideD + 0.012 * S) * 0.5 + 0.002 * S);
    pouchSlideOffset.add(capCore, capTopCap, capGlowBar);

    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(
            `capacitor_heatsink_fin_${f + 1}`,
            makeRoundedBox(L.slideW + 0.016 * S, 0.009 * S, L.slideD + 0.008 * S, 0.003 * S, 2, 2.2),
            matBrass
        );
        fin.position.set(0, -0.014 * S + f * 0.022 * S, 0);
        pouchSlideOffset.add(fin);
    }

    // 6. Hero Asymmetric Narrative Gear Cluster (Left: Phase Telemetry + Conduit | Right: Jammer Mast + Spare Cell)
    // Local -X = Anatomical Left
    const calibPod = markNamedPart(makeMesh('phase_calib_pod', makeRoundedBox(0.054 * S, 0.115 * S, 0.072 * S, 0.010 * S, 2, 2.4), matChassis));
    calibPod.position.set(-L.bodyW * 0.5 - 0.016 * S, 0.095 * S, L.chassisZ + 0.006 * S);
    packSwayPivot.add(calibPod);

    const fiberConduit = makeMesh(
        'phase_fiber_conduit',
        makeTaperedTube([
            [-L.bodyW * 0.5 - 0.012 * S, 0.045 * S, L.chassisZ + 0.012 * S],
            [-L.bodyW * 0.5 - 0.036 * S, -0.045 * S, L.chassisZ + 0.022 * S],
            [-L.bodyW * 0.5 + 0.010 * S, -0.115 * S, L.chassisZ + 0.016 * S]
        ], [0.011 * S, 0.011 * S, 0.010 * S], 12, 8),
        matBrass
    );
    packSwayPivot.add(fiberConduit);

    mountSurfaceDecal('decal_status_panel', calibPod, matDecalStatus, [0.056 * S, 0.082 * S], {
        face: '-x', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Local +X = Anatomical Right
    const mastBase = makeMesh('jammer_mast_base', makeRoundedBox(0.042 * S, 0.048 * S, 0.046 * S, 0.008 * S, 2, 2.3), matHardware);
    mastBase.position.set(L.bodyW * 0.5 - 0.028 * S, L.bodyH * 0.5 + 0.010 * S, L.chassisZ - 0.012 * S);
    packSwayPivot.add(mastBase);

    const mastPts = [
        [0, 0],
        [L.rMast * 1.4, 0],
        [L.rMast * 1.2, 0.035 * S],
        [L.rMast * 0.85, 0.14 * S],
        [L.rMast * 0.55, 0.21 * S],
        [0, 0.22 * S]
    ];
    const jammerMast = markNamedPart(makeMesh('jammer_antenna_mast', makeLatheProfile(mastPts, lodSeg(12, 8)), matHardware));
    jammerMast.position.set(L.bodyW * 0.5 - 0.028 * S, L.bodyH * 0.5 + 0.026 * S, L.chassisZ - 0.012 * S);
    packSwayPivot.add(jammerMast);

    const mastTipBeacon = makeMesh('jammer_tip_beacon', new THREE.OctahedronGeometry(0.013 * S, 0), matCore, false);
    mastTipBeacon.position.set(L.bodyW * 0.5 - 0.028 * S, L.bodyH * 0.5 + 0.244 * S, L.chassisZ - 0.012 * S);
    packSwayPivot.add(mastTipBeacon);

    const cellPts = [
        [0, -0.068 * S],
        [L.rCell, -0.068 * S],
        [L.rCell, -0.052 * S],
        [L.rCell * 1.12, -0.046 * S],
        [L.rCell * 1.12, -0.034 * S],
        [L.rCell, -0.028 * S],
        [L.rCell, 0.028 * S],
        [L.rCell * 1.12, 0.034 * S],
        [L.rCell * 1.12, 0.046 * S],
        [L.rCell, 0.052 * S],
        [L.rCell, 0.068 * S],
        [0, 0.068 * S]
    ];
    const phaseCell = markNamedPart(makeMesh('spare_phase_cell', makeLatheProfile(cellPts, lodSeg(16, 10)), matBrass));
    phaseCell.position.set(L.bodyW * 0.5 + 0.022 * S, -0.095 * S, L.chassisZ + 0.008 * S);
    packSwayPivot.add(phaseCell);

    for (const [cIdx, yOff] of [-0.032 * S, 0.032 * S].entries()) {
        const clampBand = makeMesh(`phase_cell_clamp_${cIdx + 1}`, makeRoundedBox(0.056 * S, 0.018 * S, 0.060 * S, 0.005 * S, 2, 2.2), matTrim);
        clampBand.position.set(L.bodyW * 0.5 + 0.012 * S, -0.095 * S + yOff, L.chassisZ + 0.008 * S);
        packSwayPivot.add(clampBand);
    }

    mountSurfaceDecal('decal_phase_dial', phaseCell, matDecalDial, [L.rCell * 1.8, L.rCell * 1.8], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // 7. Optional Articulated Side Phase-Array Projector Fins (`fin_l_pivot` on -X, `fin_r_pivot` on +X)
    const finPivots = [];
    if (emitterFins) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, packSwayPivot, [sgn * L.finAttachX, 0, L.finAttachZ], {
                role: `emitter_fin_${side}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: side === 'l' ? { y: [-65, 0] } : { y: [0, 65] },
                defaultOpenRatio: openAmount
            }));
            finPivots.push({ side, sgn, pivot: finPivot });

            const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, {
                rot: [0, sgn * openAmount * 0.85, 0]
            });

            const knuckle = makeMesh(`fin_knuckle_${side}`, makeRoundedBox(0.044 * S, 0.064 * S, 0.042 * S, 0.009 * S, 2, 2.4), matHardware);
            knuckle.position.set(0, 0, 0);

            const finPts = [
                [0, -L.finH * 0.34],
                [sgn * L.finLen, -L.finH * 0.5],
                [sgn * (L.finLen * 0.88), L.finH * 0.42],
                [sgn * (L.finLen * 0.16), L.finH * 0.36],
                [0, L.finH * 0.24]
            ];
            const finWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.finThick, 0.006 * S, {
                axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S, creaseDeg: 36
            }), 0.12);
            const finWing = markNamedPart(makeMesh(`fin_blade_${side}`, finWingGeo, matChassis));
            finWing.position.set(0, 0, 0);

            const finEmissive = makeMesh(
                `fin_phase_strip_${side}`,
                makeRoundedBox(L.finLen * 0.68, 0.014 * S, L.finThick + 0.008 * S, 0.003 * S, 2, 2.2),
                matCore, false
            );
            finEmissive.position.set(sgn * L.finLen * 0.48, 0, 0);

            const finTipGuard = makeMesh(
                `fin_tip_guard_${side}`,
                makeRoundedBox(0.022 * S, L.finH * 0.56, L.finThick + 0.010 * S, 0.005 * S, 2, 2.3),
                matTrim
            );
            finTipGuard.position.set(sgn * (L.finLen * 0.90), -0.004 * S, 0);

            finOffset.add(knuckle, finWing, finEmissive, finTipGuard);
        }
    }

    // 8. Standard Blind-Plug Sockets & Analytical Physics Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('vfx_emitter', corePivot, [0, 0, 0.045 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('top_stack', pouchSlideOffset, [0, 0.070 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_emitter_chassis', type: 'box', parentNode: packSwayPivot,
        center: [0, 0, L.chassisZ], halfExtents: [L.bodyW * 0.52, L.bodyH * 0.52, L.bodyD * 0.58], layer: 'equipment'
    });
    addCollider({
        name: 'col_capacitor_slide', type: 'box', parentNode: pouchSlidePivot,
        center: [0, 0.024 * S + openAmount * L.slideTravel, 0],
        halfExtents: [L.slideW * 0.55, L.slideH * 0.55, L.slideD * 0.55], layer: 'equipment'
    });
    for (const fp of finPivots) {
        addCollider({
            name: `col_fin_${fp.side}`, type: 'box', parentNode: fp.pivot,
            center: [fp.sgn * L.finLen * 0.48, 0, 0],
            halfExtents: [L.finLen * 0.5, L.finH * 0.46, L.finThick * 0.75], layer: 'equipment'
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