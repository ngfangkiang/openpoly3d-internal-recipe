// Asset: jetpack_thruster_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Trooper Back-Mount Jetpack with Vectored Thrusters, Sliding Cooling Bay & Conformed Harness
// Spec: #5 wearable_accessory | rigClass: hinge_mechanism | pivot: attach-point | alignMode: locked

export const meta = {
    id: 'jetpack_thruster_pack',
    name: 'Jetpack Thruster Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'thruster_boost', 'articulated_nozzles', 'sliding_fuel_bay'],
    sceneTags: ['jetpack', 'thruster', 'backpack', 'scifi', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_amber', 'stealth_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasAeroFins: { type: 'boolean', group: 'structure', default: true },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        boostDeploy: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Patrol', values: { colorway: 'orbital_white', strapMode: 'worn', hasAeroFins: true, pauldronsTier: 2, boostDeploy: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'orbital_white', strapMode: 'tucked', hasAeroFins: false, pauldronsTier: 1, boostDeploy: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Vanguard', values: { colorway: 'vanguard_amber', strapMode: 'worn', hasAeroFins: true, pauldronsTier: 3, boostDeploy: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Afterburner', values: { colorway: 'stealth_cobalt', strapMode: 'worn', hasAeroFins: true, pauldronsTier: 2, boostDeploy: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Docked Booster', values: { colorway: 'vanguard_amber', strapMode: 'tucked', hasAeroFins: true, pauldronsTier: 2, boostDeploy: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['scifi_eva_helmet', 'tactical_nvg_goggles', 'plasma_thruster_vfx', 'orbital_scout_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_amber', 'stealth_cobalt'], 'orbital_white');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasAeroFins = options.hasAeroFins !== undefined ? Boolean(options.hasAeroFins) : true;
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const boostDeploy = clamp(options.boostDeploy, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, hasAeroFins, pauldronsTier, boostDeploy, nightMode, scale: S });

    const PALETTES = {
        orbital_white: { armor: '#EEF5FB', frame: '#3A414A', metal: '#B8C4D0', strap: '#525964', core: '#00E5FF', stripe: '#FF9E2C' },
        vanguard_amber: { armor: '#D4A24C', frame: '#2E333B', metal: '#B8C4D0', strap: '#5A3A22', core: '#FF9E2C', stripe: '#C93B4B' },
        stealth_cobalt: { armor: '#2F6FD6', frame: '#2E333B', metal: '#7A828E', strap: '#3A414A', core: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const pauldronSpread = 1.0 + (pauldronsTier - 1) * 0.08;
    const L = strictLayout({
        S,
        backClearZ: Math.max(0.036 * S, (clr.backClearZ || 0.038) * S),
        swayPivotY: 0.14 * S,
        plateW: 0.25 * S,
        plateH: 0.34 * S,
        plateD: 0.028 * S,
        chassisW: 0.24 * S,
        chassisH: 0.36 * S,
        chassisD: 0.14 * S,
        chassisCenterY: -0.15 * S,
        chassisCenterZ: 0.085 * S,
        podX: 0.175 * S * pauldronSpread,
        podY: -0.14 * S,
        podZ: 0.105 * S,
        rPod: 0.068 * S,
        podH: 0.34 * S,
        nozzlePivotY: -0.305 * S,
        nozzleLen: 0.135 * S,
        rNozzleTop: 0.056 * S,
        rNozzleMid: 0.044 * S,
        rNozzleExit: 0.066 * S,
        baySlideMax: 0.11 * S,
        bayW: 0.125 * S,
        bayH: 0.14 * S,
        bayD: 0.092 * S,
        bayTopY: 0.085 * S,
        strapX: Math.min(0.115 * S, (clr.torsoHalfW || 0.17) * 0.64 * S),
        strapTopY: 0.14 * S,
        strapBotY: -0.15 * S,
        finSpan: 0.21 * S,
        finChord: 0.15 * S,
        finThick: 0.018 * S
    });

    const matArmor = makeMat('mat_chassis_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_frame_dark', 'secondary_trim', {
        color: pal.frame, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_metal_nozzle', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matStrap = makeMat('mat_strap_harness', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_visor_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matCore = makeMat('mat_plasma_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalTelemetry = makeCanvasDecal('mat_decal_telemetry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E333B';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(28 + i * 38, h - 24);
            ctx.lineTo(48 + i * 38, h - 24);
            ctx.lineTo(62 + i * 38, h - 52);
            ctx.lineTo(42 + i * 38, h - 52);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JP-09', w * 0.5, h * 0.36, w - 64);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('THRUST OK', w * 0.5, h * 0.62, w - 72);
    }, {
        width: 256, height: 256, roughness: 0.38, metalness: 0.05,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matDecalGauge = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 0.8, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 1.85, Math.PI * 2.18);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        if (matByName.mat_chassis_armor) matByName.mat_chassis_armor.color.set(p.armor);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.frame);
        if (matByName.mat_metal_nozzle) matByName.mat_metal_nozzle.color.set(p.metal);
        if (matByName.mat_strap_harness) matByName.mat_strap_harness.color.set(p.strap);
        if (matByName.mat_plasma_core) {
            matByName.mat_plasma_core.color.set(p.core);
            setDayEmissive(matByName.mat_plasma_core, p.core, 0.35);
            setNightEmissive(matByName.mat_plasma_core, p.core, 1.55);
        }
        if (matByName.mat_decal_telemetry) {
            setDayEmissive(matByName.mat_decal_telemetry, p.core, 0.12);
            setNightEmissive(matByName.mat_decal_telemetry, p.core, 0.85);
        }
        if (matByName.mat_decal_gauge) {
            setDayEmissive(matByName.mat_decal_gauge, p.core, 0.15);
            setNightEmissive(matByName.mat_decal_gauge, p.core, 0.95);
        }
    });

    // ---- 1. Back-Mount Harness Plate & Conformed Torso Straps (on animGroup) ----
    const backPlate = markNamedPart(makeMesh(
        'harness_back_plate',
        makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, 2.4),
        matFrame
    ));
    backPlate.position.set(0, -0.01 * S, L.plateD * 0.5);
    animGroup.add(backPlate);

    const backPad = makeMesh(
        'harness_cushion_pad',
        makeRoundedBox(L.plateW * 0.78, L.plateH * 0.82, 0.016 * S, 0.008 * S, 2, 2.3),
        matStrap
    );
    backPad.position.set(0, -0.01 * S, 0.008 * S);
    animGroup.add(backPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const upperAnchor = [sgn * L.strapX, L.strapTopY, L.plateD * 0.65];
        const lowerAnchor = [sgn * L.strapX * 1.06, L.strapBotY, L.plateD * 0.65];

        const topClasp = makeMesh(
            `harness_clasp_top_${tag}`,
            makeRoundedBox(0.044 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, 2.3),
            matMetal
        );
        topClasp.position.set(upperAnchor[0], upperAnchor[1], upperAnchor[2] + 0.006 * S);
        const botClasp = makeMesh(
            `harness_clasp_bot_${tag}`,
            makeRoundedBox(0.044 * S, 0.034 * S, 0.024 * S, 0.007 * S, 2, 2.3),
            matMetal
        );
        botClasp.position.set(lowerAnchor[0], lowerAnchor[1], lowerAnchor[2] + 0.006 * S);
        animGroup.add(topClasp, botClasp);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(clr, upperAnchor, lowerAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.038 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matStrap));
            animGroup.add(strapMesh);
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${tag}`,
                makeTaperedTube([
                    upperAnchor,
                    [sgn * (L.strapX + 0.012 * S), 0.04 * S, L.plateD * 0.85],
                    lowerAnchor
                ], 0.011 * S, 10, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] }),
                matStrap
            );
            animGroup.add(tuckedLoop);
        }
        void idx;
    }

    // ---- 2. Main Jetpack Sway Pivot (Strict -4 deg X Cap Prevents Back Clipping) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mountBridge = makeMesh(
        'chassis_mount_bridge',
        makeRoundedBox(L.plateW * 0.68, L.plateH * 0.68, 0.055 * S, 0.012 * S, 2, 2.3),
        matFrame
    );
    mountBridge.position.set(0, L.chassisCenterY, 0.012 * S);
    packSwayPivot.add(mountBridge);

    const chassisMain = markNamedPart(makeMesh(
        'chassis_main_hull',
        makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.026 * S, { segments: 3, smoothness: 2.45, taper: 0.88, taperAnchor: 'bottom' }),
        matArmor
    ));
    chassisMain.position.set(0, L.chassisCenterY, L.chassisCenterZ);
    packSwayPivot.add(chassisMain);

    const upperCowling = makeMesh(
        'chassis_upper_cowling',
        makeRoundedBox(L.chassisW * 0.88, 0.088 * S, L.chassisD * 0.86, 0.020 * S, 2, 2.4),
        matFrame
    );
    upperCowling.position.set(0, L.chassisCenterY + L.chassisH * 0.44, L.chassisCenterZ - 0.006 * S);
    packSwayPivot.add(upperCowling);

    const lowerKeel = makeMesh(
        'chassis_lower_keel',
        makeRoundedBox(L.chassisW * 0.74, 0.068 * S, L.chassisD * 0.78, 0.016 * S, 2, 2.4),
        matFrame
    );
    lowerKeel.position.set(0, L.chassisCenterY - L.chassisH * 0.48, L.chassisCenterZ - 0.005 * S);
    packSwayPivot.add(lowerKeel);

    const rearArmorBay = makeMesh(
        'chassis_rear_panel',
        makeRecessedPanel(L.chassisW * 0.76, L.chassisH * 0.34, 0.026 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matArmor
    );
    rearArmorBay.position.set(0, L.chassisCenterY + 0.095 * S, L.chassisCenterZ + L.chassisD * 0.5 + 0.006 * S);
    packSwayPivot.add(rearArmorBay);

    mountSurfaceDecal('decal_rear_telemetry', rearArmorBay, matDecalTelemetry, [L.chassisW * 0.56, L.chassisH * 0.24], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012 * S, conformToSurface: 'auto', parent: packSwayPivot
    });

    const topGrabHandle = makeMesh(
        'chassis_grab_handle',
        makeTaperedTube([
            [-0.072 * S, L.chassisCenterY + L.chassisH * 0.51, L.chassisCenterZ - 0.012 * S],
            [-0.068 * S, L.chassisCenterY + L.chassisH * 0.60, L.chassisCenterZ - 0.004 * S],
            [0.068 * S, L.chassisCenterY + L.chassisH * 0.60, L.chassisCenterZ - 0.004 * S],
            [0.072 * S, L.chassisCenterY + L.chassisH * 0.51, L.chassisCenterZ - 0.012 * S]
        ], 0.010 * S, 12, 8),
        matMetal
    );
    packSwayPivot.add(topGrabHandle);

    // ---- 3. Energy Core Pivot (Standardized core_pivot on Rear Center) ----
    const coreZ = L.chassisCenterZ + L.chassisD * 0.5 + 0.016 * S;
    const coreY = L.chassisCenterY - 0.055 * S;
    const reactorBezel = markNamedPart(makeMesh(
        'reactor_outer_bezel',
        makeLatheProfile([
            [0, -0.014 * S], [0.064 * S, -0.014 * S], [0.068 * S, 0.006 * S],
            [0.056 * S, 0.018 * S], [0.044 * S, 0.012 * S], [0, 0.010 * S]
        ], lodSeg(18, 12)),
        matMetal
    ));
    reactorBezel.rotation.x = Math.PI * 0.5;
    reactorBezel.position.set(0, coreY, coreZ);
    packSwayPivot.add(reactorBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, coreY, coreZ + 0.014 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreHub = makeMesh(
        'reactor_core_disc',
        makeLatheProfile([
            [0, -0.008 * S], [0.042 * S, -0.008 * S], [0.044 * S, 0.006 * S],
            [0.028 * S, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(16, 10)),
        matCore,
        false
    );
    coreHub.rotation.x = Math.PI * 0.5;
    corePivot.add(coreHub);

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const vane = makeMesh(`reactor_vane_${i + 1}`, makeRoundedBox(0.012 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.2), matMetal);
        vane.position.set(Math.cos(ang) * 0.024 * S, Math.sin(ang) * 0.024 * S, 0.008 * S);
        vane.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(vane);
    }

    const reactorGlass = makeMesh(
        'reactor_glass_dome',
        makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.044 * S, 0.010 * S],
            [0.032 * S, 0.020 * S], [0.014 * S, 0.025 * S], [0, 0.026 * S]
        ], lodSeg(16, 10)),
        matGlass,
        false
    );
    reactorGlass.rotation.x = Math.PI * 0.5;
    reactorGlass.position.set(0, coreY, coreZ + 0.010 * S);
    packSwayPivot.add(reactorGlass);

    // ---- 4. Sliding Cooling & Fuel-Cell Bay (prismatic_slide via makeOffsetGroup) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.chassisCenterY + L.chassisH * 0.34, L.chassisCenterZ + 0.004 * S], {
        role: 'fuel_bay_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.baySlideMax] },
        defaultOpenRatio: boostDeploy
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, boostDeploy * L.baySlideMax, 0]
    });

    const fuelCellBody = markNamedPart(makeMesh(
        'fuel_cell_canister',
        makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.016 * S, 2, 2.3),
        matFrame
    ));
    const fuelCellCap = makeMesh(
        'fuel_cell_top_cap',
        makeRoundedBox(L.bayW * 1.06, 0.030 * S, L.bayD * 1.06, 0.010 * S, 2, 2.4),
        matArmor
    );
    fuelCellCap.position.set(0, L.bayH * 0.5 + 0.006 * S, 0);
    const fuelCellGlow = makeMesh(
        'fuel_cell_charge_bar',
        makeRoundedBox(L.bayW * 0.72, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.2),
        matCore,
        false
    );
    fuelCellGlow.position.set(0, 0.018 * S, L.bayD * 0.5 + 0.003 * S);
    const fuelCellVent = makeMesh(
        'fuel_cell_top_vent',
        makeRecessedPanel(L.bayW * 0.68, 0.018 * S, L.bayD * 0.58, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
        matMetal
    );
    fuelCellVent.position.set(0, L.bayH * 0.5 + 0.018 * S, 0);
    pouchSlideOffset.add(fuelCellBody, fuelCellCap, fuelCellGlow, fuelCellVent);

    // ---- 5. Twin Fuel Pods, Vectored Gimbal Nozzles & Optional Aero Fins ----
    // Back-Mount Handedness Iron Law: local -X = Anatomical Left ('l'), local +X = Anatomical Right ('r')
    const podLathe = makeLatheProfile([
        [0, -L.podH * 0.48], [L.rPod * 0.78, -L.podH * 0.48], [L.rPod * 0.96, -L.podH * 0.36],
        [L.rPod, 0.02 * S], [L.rPod * 0.94, L.podH * 0.36],
        [L.rPod * 0.66, L.podH * 0.48], [0, L.podH * 0.52]
    ], lodSeg(18, 12));

    const nozzleOuterGeo = makeLatheProfile([
        [0, 0.015 * S], [L.rNozzleTop * 0.92, 0.015 * S], [L.rNozzleTop, -0.018 * S],
        [L.rNozzleMid, -0.052 * S], [L.rNozzleExit, -L.nozzleLen],
        [L.rNozzleExit * 0.84, -L.nozzleLen], [L.rNozzleMid * 0.78, -0.052 * S], [0, -0.036 * S]
    ], lodSeg(18, 12));

    const nozzleThroatGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rNozzleMid * 0.74, -0.048 * S], [L.rNozzleExit * 0.76, -L.nozzleLen + 0.014 * S],
        [0, -L.nozzleLen + 0.024 * S]
    ], lodSeg(14, 10));

    const thrusterPivots = {};
    const thrusterOffsets = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.podX;

        const podBody = markNamedPart(makeMesh(`thruster_pod_${tag}`, podLathe, matArmor));
        podBody.position.set(px, L.podY, L.podZ);
        packSwayPivot.add(podBody);

        const podIntake = makeMesh(
            `pod_top_intake_${tag}`,
            makeRecessedPanel(L.rPod * 1.12, 0.026 * S, L.rPod * 1.12, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
            matFrame
        );
        podIntake.position.set(px, L.podY + L.podH * 0.49, L.podZ);
        packSwayPivot.add(podIntake);

        for (const [bIdx, by] of [0.09 * S, -0.10 * S].entries()) {
            const band = makeMesh(
                `pod_clamp_band_${tag}_${bIdx + 1}`,
                makeLatheProfile([
                    [L.rPod * 0.96, -0.016 * S], [L.rPod * 1.10, -0.016 * S],
                    [L.rPod * 1.10, 0.016 * S], [L.rPod * 0.96, 0.016 * S], [0, 0.016 * S], [0, -0.016 * S]
                ], lodSeg(16, 10)),
                matMetal
            );
            band.position.set(px, L.podY + by, L.podZ);
            packSwayPivot.add(band);

            makeStrutBetween(
                `pod_bridge_${tag}_${bIdx + 1}`,
                [sgn * L.chassisW * 0.42, L.podY + by, L.chassisCenterZ + 0.012 * S],
                [px - sgn * L.rPod * 0.72, L.podY + by, L.podZ],
                0.018 * S,
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
            );
        }

        // Vectored Gimbal Thruster Pivot
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, packSwayPivot, [px, L.nozzlePivotY, L.podZ], {
            role: 'thruster_gimbal',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-18, 18] }
        }));
        thrusterPivots[tag] = tPivot;

        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, {
            rot: [boostDeploy * 0.32, 0, sgn * boostDeploy * 0.14],
            pos: [0, 0, 0]
        });
        thrusterOffsets[tag] = tOffset;

        const gimbalCollar = makeMesh(
            `thruster_gimbal_collar_${tag}`,
            makeRoundedBox(L.rNozzleTop * 2.15, 0.034 * S, L.rNozzleTop * 2.15, 0.010 * S, 2, 2.3),
            matFrame
        );
        const nozzleBell = markNamedPart(makeMesh(`thruster_nozzle_${tag}`, nozzleOuterGeo, matMetal));
        const nozzleThroat = makeMesh(`thruster_throat_${tag}`, nozzleThroatGeo, matCore, false);
        tOffset.add(gimbalCollar, nozzleBell, nozzleThroat);

        for (let p = 0; p < 3; p++) {
            const pAng = (p * Math.PI * 2) / 3 + (sgn < 0 ? 0.3 : -0.3);
            const petal = makeMesh(
                `nozzle_petal_${tag}_${p + 1}`,
                makeRoundedBox(0.028 * S, 0.064 * S, 0.010 * S, 0.003 * S, 1, 2.2),
                matFrame
            );
            const pr = L.rNozzleExit * 0.94;
            petal.position.set(Math.cos(pAng) * pr, -L.nozzleLen * 0.72, Math.sin(pAng) * pr);
            petal.rotation.y = -pAng + Math.PI * 0.5;
            petal.rotation.x = -0.18;
            tOffset.add(petal);
        }

        // Optional Swept Aero Stabilizer Fins (Structure Knob)
        if (hasAeroFins) {
            const finPts = [
                [0, 0.06 * S],
                [L.finSpan, -0.02 * S],
                [L.finSpan * 0.92, -0.095 * S],
                [0.01 * S, -0.075 * S]
            ];
            const finGeo = makeBeveledExtrude(
                finPts.map(([u, v]) => [sgn * u, v]),
                L.finThick,
                0.004 * S,
                { axis: 'z', bevelSegments: 2, cornerRadius: 0.008 * S }
            );
            const finMesh = markNamedPart(makeMesh(`aero_fin_${tag}`, finGeo, matArmor));
            finMesh.position.set(px + sgn * (L.rPod * 0.78), L.podY + 0.04 * S, L.podZ - 0.01 * S);
            finMesh.rotation.y = -sgn * 0.22;
            packSwayPivot.add(finMesh);

            const finRoot = makeMesh(
                `aero_fin_root_${tag}`,
                makeRoundedBox(0.036 * S, 0.145 * S, 0.042 * S, 0.009 * S, 2, 2.3),
                matFrame
            );
            finRoot.position.set(px + sgn * (L.rPod * 0.92), L.podY + 0.03 * S, L.podZ - 0.006 * S);
            packSwayPivot.add(finRoot);

            const finLight = makeMesh(
                `aero_fin_beacon_${tag}`,
                makeRoundedBox(0.020 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.3),
                matCore,
                false
            );
            finLight.position.set(
                px + sgn * (L.rPod * 0.78 + L.finSpan * 0.90 * Math.cos(0.22)),
                L.podY - 0.016 * S,
                L.podZ - 0.01 * S + L.finSpan * 0.90 * Math.sin(0.22)
            );
            packSwayPivot.add(finLight);
        }
    }

    // ---- 6. Asymmetric Narrative Details (Left Comms Mast + Pressure Dial, Right Coolant Hose) ----
    const mastBaseX = -L.podX + 0.014 * S;
    const mastBaseY = L.podY + L.podH * 0.44;
    const mastBaseZ = L.podZ - 0.026 * S;
    const commsMast = markNamedPart(makeMesh(
        'comms_antenna_mast',
        makeTaperedTube([
            [mastBaseX, mastBaseY - 0.02 * S, mastBaseZ],
            [mastBaseX - 0.012 * S, mastBaseY + 0.12 * S, mastBaseZ - 0.010 * S],
            [mastBaseX - 0.022 * S, mastBaseY + 0.23 * S, mastBaseZ - 0.018 * S]
        ], [0.011 * S, 0.007 * S, 0.004 * S], 10, 8),
        matMetal
    ));
    const commsBeacon = makeMesh(
        'comms_beacon_tip',
        makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.007 * S, 2, 2.4),
        matCore,
        false
    );
    commsBeacon.position.set(mastBaseX - 0.022 * S, mastBaseY + 0.236 * S, mastBaseZ - 0.018 * S);
    packSwayPivot.add(commsMast, commsBeacon);

    const gaugeCap = makeMesh(
        'left_pressure_gauge_cap',
        makeLatheProfile([
            [0, -0.016 * S], [0.032 * S, -0.016 * S], [0.034 * S, 0.008 * S],
            [0.028 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(16, 10)),
        matMetal
    );
    gaugeCap.rotation.x = Math.PI * 0.5;
    gaugeCap.position.set(-L.podX, L.podY + 0.005 * S, L.podZ + L.rPod * 0.92);
    packSwayPivot.add(gaugeCap);

    mountSurfaceDecal('decal_pressure_gauge', gaugeCap, matDecalGauge, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: packSwayPivot
    });

    const coolantHose = markNamedPart(makeMesh(
        'right_coolant_hose',
        makeTaperedTube([
            [L.chassisW * 0.36, L.chassisCenterY + 0.06 * S, L.chassisCenterZ + L.chassisD * 0.38],
            [L.chassisW * 0.56, L.chassisCenterY + 0.02 * S, L.podZ + L.rPod * 0.86],
            [L.podX + 0.024 * S, L.podY - 0.04 * S, L.podZ + L.rPod * 0.96],
            [L.podX, L.podY - 0.10 * S, L.podZ + L.rPod * 0.65]
        ], 0.013 * S, 16, 8),
        matStrap
    ));
    packSwayPivot.add(coolantHose);

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('thruster_fx_l', thrusterOffsets.l, [0, -L.nozzleLen, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterOffsets.r, [0, -L.nozzleLen, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', pouchSlideOffset, [0, L.bayTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pack_chassis',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.chassisCenterY, L.chassisCenterZ],
        halfExtents: [L.podX + L.rPod + (hasAeroFins ? L.finSpan * 0.75 : 0.02 * S), L.chassisH * 0.56, L.chassisD * 0.72],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_thruster_l',
        type: 'capsule',
        parentNode: thrusterPivots.l,
        center: [0, -L.nozzleLen * 0.5, 0],
        radius: L.rNozzleExit,
        height: L.nozzleLen,
        axis: 'y',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_thruster_r',
        type: 'capsule',
        parentNode: thrusterPivots.r,
        center: [0, -L.nozzleLen * 0.5, 0],
        radius: L.rNozzleExit,
        height: L.nozzleLen,
        axis: 'y',
        layer: 'equipment'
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