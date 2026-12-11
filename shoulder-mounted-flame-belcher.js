// Asset: shoulder_mounted_flame_belcher | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated over-shoulder flame belcher mounted on an armored twin-tank dorsal fuel pack.
// Rig: hinge_mechanism (pack_sway_pivot -> belcher_yaw_pivot -> belcher_pitch_pivot + pouch_slide_pivot + core_pivot).

export const meta = {
    id: 'shoulder_mounted_flame_belcher',
    name: 'Shoulder-Mounted Flame Belcher',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.48,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'articulated_turret', 'flamethrower_pack'],
    sceneTags: ['backpack', 'wearable', 'flamethrower', 'scifi', 'industrial', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forge_hazard', options: ['forge_hazard', 'crimson_pyro', 'cobalt_plasma'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasReserveTank: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forge Hazard Ready',
            values: { colorway: 'forge_hazard', pauldronsTier: 2, strapMode: 'worn', hasReserveTank: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tucked Rig',
            values: { colorway: 'forge_hazard', pauldronsTier: 1, strapMode: 'tucked', hasReserveTank: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Pyro Overdrive',
            values: { colorway: 'crimson_pyro', pauldronsTier: 3, strapMode: 'worn', hasReserveTank: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Plasma Purge',
            values: { colorway: 'cobalt_plasma', pauldronsTier: 2, strapMode: 'worn', hasReserveTank: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Field Mount',
            values: { colorway: 'crimson_pyro', pauldronsTier: 2, strapMode: 'tucked', hasReserveTank: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pyro_hazard_helmet', 'pressurized_napalm_canister', 'flamethrower_muzzle_vfx', 'industrial_welder_gauntlets'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forge_hazard', 'crimson_pyro', 'cobalt_plasma'], 'forge_hazard');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasReserveTank = options.hasReserveTank !== undefined ? Boolean(options.hasReserveTank) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, hasReserveTank, openAmount, nightMode, scale: S });

    const PALETTES = {
        forge_hazard: { primary: '#D97B29', secondary: '#3A414A', hardware: '#D4A24C', strap: '#5A3A22', core: '#FF9E2C' },
        crimson_pyro: { primary: '#C93B4B', secondary: '#2E333B', hardware: '#B8C4D0', strap: '#4A3528', core: '#FF5E2B' },
        cobalt_plasma: { primary: '#2F6FD6', secondary: '#3A414A', hardware: '#B8C4D0', strap: '#3B4252', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forge_hazard;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoHalfW = (clr.torsoHalfW || 0.19) * S;
    const shoulderBridgeY = (clr.shoulderBridgeY || 0.18) * S;
    const backClearZ = Math.max(0.028 * S, (clr.backClearZ || 0.032) * S);

    const L = strictLayout({
        S,
        torsoHalfW,
        shoulderBridgeY,
        mountZ: backClearZ,
        packTopY: 0.09 * S,
        packW: 0.28 * S,
        packH: 0.34 * S,
        packD: 0.15 * S,
        packCenterY: -0.095 * S,
        packCenterZ: 0.085 * S,
        rTank: 0.056 * S,
        tankH: 0.29 * S,
        tankOffsetX: 0.078 * S,
        tankZ: 0.155 * S,
        boomX: Math.max(0.25 * S, torsoHalfW + 0.08 * S),
        boomTopY: Math.max(0.24 * S, shoulderBridgeY + 0.09 * S),
        boomZ: 0.075 * S,
        cannonLen: 0.36 * S,
        rBarrel: 0.032 * S,
        rMuzzle: 0.052 * S,
        rReserve: 0.042 * S,
        reserveH: 0.21 * S,
        ventSlideMax: 0.085 * S
    });

    const matArmor = makeMat('mat_belcher_armor', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_belcher_frame', 'secondary_trim', {
        color: pal.secondary, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_belcher_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_belcher_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matHose = makeMat('mat_belcher_hose', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_belcher_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matCore = makeMat('mat_belcher_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F6EFE2';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, Math.PI * 0.75, Math.PI * 1.95);
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = w * 0.07;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, Math.PI * 1.95, Math.PI * 2.25);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.07;
        ctx.stroke();
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.62, cy + Math.sin(ang) * r * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.45, w * 0.4);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A2E35';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        const stripeW = w * 0.14;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.55, 0);
            ctx.lineTo(x + h * 0.55, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, h * 0.30, w, h * 0.40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAME MK-IV', w * 0.5, h * 0.51, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forge_hazard;
        if (matByName.mat_belcher_armor) matByName.mat_belcher_armor.color.set(p.primary);
        if (matByName.mat_belcher_frame) matByName.mat_belcher_frame.color.set(p.secondary);
        if (matByName.mat_belcher_hardware) matByName.mat_belcher_hardware.color.set(p.hardware);
        if (matByName.mat_belcher_strap) matByName.mat_belcher_strap.color.set(p.strap);
        if (matByName.mat_belcher_core) {
            matByName.mat_belcher_core.color.set(p.core);
            setDayEmissive(matByName.mat_belcher_core, p.core, 0.32);
            setNightEmissive(matByName.mat_belcher_core, p.core, 1.55);
        }
    });

    // 1. Back-Mount Baseplate & Optional Conformed Torso Harness (on animGroup)
    const backPad = markNamedPart(makeMesh('harness_back_pad', makeRoundedBox(0.24 * S, 0.30 * S, 0.026 * S, 0.008 * S, 2, 2.4), matFrame));
    backPad.position.set(0, -0.01 * S, 0.014 * S);
    animGroup.add(backPad);

    const upperAnchorBar = makeMesh('harness_upper_bar', makeRoundedBox(0.26 * S, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.4), matHardware);
    upperAnchorBar.position.set(0, L.packTopY, 0.018 * S);
    animGroup.add(upperAnchorBar);

    if (strapMode === 'worn') {
        const strapX = Math.min(L.torsoHalfW * 0.72, 0.135 * S);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const startAnchor = [sgn * strapX, 0.11 * S, 0.014 * S];
            const endAnchor = [sgn * strapX, -0.12 * S, 0.014 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.040 * S,
                strapThick: 0.011 * S
            });
            const strapMesh = markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matStrap));
            strapMesh.position.set(startAnchor[0], startAnchor[1], startAnchor[2]);
            animGroup.add(strapMesh);

            const buckle = makeMesh(`harness_buckle_${side}`, makeRoundedBox(0.048 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3), matHardware);
            buckle.position.set(sgn * strapX, 0.095 * S, 0.024 * S);
            animGroup.add(buckle);
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const clasp = makeMesh(`harness_tuck_clasp_${side}`, makeRoundedBox(0.036 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.3), matStrap);
            clasp.position.set(sgn * 0.105 * S, 0.04 * S, 0.022 * S);
            animGroup.add(clasp);
        }
    }

    // 2. Main Swaying Fuel Pack Assembly (pack_sway_pivot)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packTopY, L.mountZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const chassisMesh = markNamedPart(makeMesh('fuel_pack_chassis', makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.45), matArmor));
    chassisMesh.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(chassisMesh);

    const topManifold = markNamedPart(makeMesh('fuel_top_manifold', makeRoundedBox(L.packW * 0.86, 0.068 * S, L.packD * 0.82, 0.014 * S, 2, 2.4), matFrame));
    topManifold.position.set(0, L.packCenterY + L.packH * 0.5 + 0.016 * S, L.packCenterZ - 0.005 * S);
    packSwayPivot.add(topManifold);

    const sumpGuard = makeMesh('fuel_sump_guard', makeRoundedBox(L.packW * 0.90, 0.052 * S, L.packD * 0.92, 0.014 * S, 2, 2.4), matFrame);
    sumpGuard.position.set(0, L.packCenterY - L.packH * 0.5 - 0.008 * S, L.packCenterZ + 0.004 * S);
    packSwayPivot.add(sumpGuard);

    // Recessed thermal exhaust bay on rear (+Z) lower face of chassis
    const exhaustBay = makeMesh('pack_exhaust_bay', makeRecessedPanel(0.11 * S, 0.11 * S, 0.032 * S, 0.014 * S, 0.022 * S, 0.004 * S, { upAxis: '+z' }), matFrame);
    exhaustBay.position.set(0, L.packCenterY - 0.06 * S, L.packCenterZ + L.packD * 0.5 + 0.008 * S);
    packSwayPivot.add(exhaustBay);

    // Glowing thermal coil fins tucked inside recessed bay
    for (const [idx, oy] of [-0.024 * S, 0, 0.024 * S].entries()) {
        const coil = makeMesh(`thermal_coil_${idx + 1}`, makeRoundedBox(0.072 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2), matCore, false);
        coil.position.set(0, L.packCenterY - 0.06 * S + oy, L.packCenterZ + L.packD * 0.5 + 0.006 * S);
        packSwayPivot.add(coil);
    }

    // Prismatic sliding heat-vent shutter over thermal coils (pouch_slide_pivot)
    const ventSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.packCenterY - 0.06 * S, L.packCenterZ + L.packD * 0.5 + 0.026 * S], {
        role: 'vent_shutter_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.ventSlideMax] },
        defaultOpenRatio: openAmount
    }));
    const ventSlideOffset = makeOffsetGroup(ventSlidePivot, 'vent_slide_offset', [0, 0, 0], [0, openAmount * L.ventSlideMax * 0.9, 0]);
    const ventShutter = markNamedPart(makeMesh('vent_shutter_plate', makeRoundedBox(0.098 * S, 0.098 * S, 0.018 * S, 0.005 * S, 2, 2.3), matHardware));
    ventSlideOffset.add(ventShutter);
    const ventHandle = makeMesh('vent_shutter_handle', makeRoundedBox(0.056 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.2), matFrame);
    ventHandle.position.set(0, -0.028 * S, 0.012 * S);
    ventSlideOffset.add(ventHandle);

    // Central Pressure Gauge (above exhaust bay on +Z face)
    const rGauge = 0.038 * S;
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [rGauge, 0], [rGauge * 1.04, 0.010 * S], [rGauge * 0.94, 0.022 * S],
        [rGauge * 0.78, 0.022 * S], [rGauge * 0.78, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matHardware));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(0, L.packCenterY + 0.075 * S, L.packCenterZ + L.packD * 0.5 - 0.004 * S);
    packSwayPivot.add(gaugeBezel);

    const gaugeFace = makeMesh('pressure_gauge_face', makeLatheProfile([[0, 0], [rGauge * 0.78, 0], [rGauge * 0.78, 0.006 * S], [0, 0.006 * S]], 18), matFrame);
    gaugeFace.rotation.x = Math.PI * 0.5;
    gaugeFace.position.set(0, L.packCenterY + 0.075 * S, L.packCenterZ + L.packD * 0.5 + 0.008 * S);
    packSwayPivot.add(gaugeFace);

    mountSurfaceDecal('pressure_gauge_dial', gaugeFace, matGaugeDecal, [rGauge * 1.42, rGauge * 1.42], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: packSwayPivot
    });

    const gaugeGlass = makeMesh('pressure_gauge_glass', makeLatheProfile([[0, 0], [rGauge * 0.78, 0], [rGauge * 0.74, 0.008 * S], [0, 0.012 * S]], 18), matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.position.set(0, L.packCenterY + 0.075 * S, L.packCenterZ + L.packD * 0.5 + 0.017 * S);
    packSwayPivot.add(gaugeGlass);

    // Twin Vertical Pressurized Fuel Tanks on Rear (+Z) of Pack
    const mainTankProfile = [
        [0, -L.tankH * 0.5],
        [L.rTank * 0.72, -L.tankH * 0.49],
        [L.rTank, -L.tankH * 0.39],
        [L.rTank, L.tankH * 0.36],
        [L.rTank * 0.78, L.tankH * 0.46],
        [L.rTank * 0.36, L.tankH * 0.50],
        [L.rTank * 0.36, L.tankH * 0.56],
        [0, L.tankH * 0.56]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const tx = sgn * L.tankOffsetX;
        const tankMesh = markNamedPart(makeMesh(`fuel_tank_${side}`, makeLatheProfile(mainTankProfile, 20), matArmor));
        tankMesh.position.set(tx, L.packCenterY, L.tankZ);
        packSwayPivot.add(tankMesh);

        for (const [bIdx, by] of [-0.075 * S, 0.075 * S].entries()) {
            const band = makeMesh(`fuel_tank_band_${side}_${bIdx + 1}`, makeLatheProfile([
                [0, -0.012 * S], [L.rTank * 1.07, -0.012 * S], [L.rTank * 1.07, 0.012 * S], [0, 0.012 * S]
            ], 20), matHardware);
            band.position.set(tx, L.packCenterY + by, L.tankZ);
            packSwayPivot.add(band);
        }

        const feedPipe = makeMesh(`tank_manifold_pipe_${side}`, makeTaperedTube([
            [tx, L.packCenterY + L.tankH * 0.52, L.tankZ],
            [tx, L.packCenterY + L.tankH * 0.62, L.tankZ - 0.025 * S],
            [tx * 0.62, L.packCenterY + L.packH * 0.5 + 0.018 * S, L.packCenterZ]
        ], [0.012 * S, 0.011 * S], 10, 8), matHardware);
        packSwayPivot.add(feedPipe);
    }

    // Asymmetric Left-Flank Reserve Fuel Canister & Shutoff Valve (hasReserveTank)
    if (hasReserveTank) {
        const rxPos = -(L.packW * 0.5 + L.rReserve * 0.95);
        const ryPos = L.packCenterY - 0.02 * S;
        const rzPos = L.packCenterZ + 0.012 * S;
        const reserveMesh = markNamedPart(makeMesh('reserve_fuel_canister', makeLatheProfile([
            [0, -L.reserveH * 0.5],
            [L.rReserve * 0.80, -L.reserveH * 0.48],
            [L.rReserve, -L.reserveH * 0.36],
            [L.rReserve, L.reserveH * 0.36],
            [L.rReserve * 0.72, L.reserveH * 0.48],
            [L.rReserve * 0.32, L.reserveH * 0.55],
            [0, L.reserveH * 0.55]
        ], 18), matHardware));
        reserveMesh.position.set(rxPos, ryPos, rzPos);
        reserveMesh.rotation.z = 0.08;
        packSwayPivot.add(reserveMesh);

        const reserveCradle = makeMesh('reserve_cradle_bracket', makeRoundedBox(0.068 * S, 0.042 * S, 0.054 * S, 0.008 * S, 2, 2.3), matFrame);
        reserveCradle.position.set(-(L.packW * 0.5 + 0.012 * S), ryPos, rzPos);
        packSwayPivot.add(reserveCradle);

        const valveWheel = makeMesh('reserve_shutoff_valve', makeLatheProfile([
            [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.028 * S, 0.008 * S], [0, 0.008 * S]
        ], 12), matArmor);
        valveWheel.position.set(rxPos - 0.012 * S, ryPos + L.reserveH * 0.56, rzPos);
        valveWheel.rotation.z = 0.08;
        packSwayPivot.add(valveWheel);

        const reserveHose = makeMesh('reserve_feed_hose', makeTaperedTube([
            [rxPos - 0.008 * S, ryPos + L.reserveH * 0.48, rzPos],
            [rxPos - 0.022 * S, ryPos + L.reserveH * 0.68, rzPos - 0.012 * S],
            [-L.packW * 0.34, L.packCenterY + L.packH * 0.5 + 0.016 * S, L.packCenterZ]
        ], [0.011 * S, 0.011 * S], 12, 8), matHose);
        packSwayPivot.add(reserveHose);
    }

    // 3. Heavy Articulated Over-Shoulder Riser Pylon (Anatomical Right = local +X)
    const boomLocalY = L.boomTopY - L.packTopY;
    const pylonBasePt = [L.packW * 0.42, L.packCenterY + L.packH * 0.36, L.packCenterZ - 0.01 * S];
    const pylonElbowPt = [L.boomX, boomLocalY - 0.045 * S, L.boomZ];
    const pylonTopPt = [L.boomX, boomLocalY, L.boomZ];

    const shoulderArmLower = markNamedPart(makeStrutBetween('shoulder_riser_strut', pylonBasePt, pylonElbowPt, [0.032 * S, 0.028 * S], matFrame, {
        embed: 0.022 * S, radialSeg: 10, parent: packSwayPivot
    }));
    const shoulderArmUpper = makeStrutBetween('shoulder_riser_post', pylonElbowPt, pylonTopPt, [0.028 * S, 0.026 * S], matHardware, {
        embed: 0.020 * S, radialSeg: 10, parent: packSwayPivot
    });
    const shoulderKneeCap = makeMesh('shoulder_riser_knuckle', makeRoundedBox(0.072 * S, 0.072 * S, 0.072 * S, 0.018 * S, 2, 2.4), matArmor);
    shoulderKneeCap.position.set(pylonElbowPt[0], pylonElbowPt[1], pylonElbowPt[2]);
    packSwayPivot.add(shoulderKneeCap);

    // Braided main fuel hose from top manifold up to shoulder turret base
    const mainFuelHose = makeMesh('belcher_main_fuel_hose', makeTaperedTube([
        [L.packW * 0.28, L.packCenterY + L.packH * 0.5 + 0.020 * S, L.packCenterZ],
        [L.boomX * 0.72, boomLocalY + 0.01 * S, L.boomZ + 0.045 * S],
        [L.boomX - 0.02 * S, boomLocalY + 0.025 * S, L.boomZ + 0.01 * S]
    ], [0.016 * S, 0.014 * S], 14, 8), matHose);
    packSwayPivot.add(mainFuelHose);

    // 4. Articulated Shoulder Turret (belcher_yaw_pivot -> belcher_pitch_pivot)
    const belcherYawPivot = markNamedPart(mountPivotAtLocal('belcher_yaw_pivot', packSwayPivot, pylonTopPt, {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-35, 25] }
    }));
    const belcherYawOffset = makeOffsetGroup(belcherYawPivot, 'belcher_yaw_offset', [0, -openAmount * 0.20, 0]);

    const turretRing = markNamedPart(makeMesh('belcher_turret_ring', makeLatheProfile([
        [0, -0.018 * S], [0.048 * S, -0.018 * S], [0.052 * S, 0.0], [0.046 * S, 0.022 * S], [0, 0.022 * S]
    ], 18), matHardware));
    belcherYawOffset.add(turretRing);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const cheek = makeMesh(`turret_trunnion_cheek_${side}`, makeRoundedBox(0.018 * S, 0.088 * S, 0.064 * S, 0.006 * S, 2, 2.3), matFrame);
        cheek.position.set(sgn * 0.058 * S, 0.046 * S, 0);
        belcherYawOffset.add(cheek);
    }

    const belcherPitchPivot = markNamedPart(mountPivotAtLocal('belcher_pitch_pivot', belcherYawOffset, [0, 0.068 * S, 0], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 35] }
    }));
    const belcherPitchOffset = makeOffsetGroup(belcherPitchPivot, 'belcher_pitch_offset', [openAmount * 0.26, 0, 0]);

    // Flame Belcher Receiver Housing (extends forward toward -Z in back_mount space)
    const receiverMesh = markNamedPart(makeMesh('belcher_receiver', makeRoundedBox(0.102 * S, 0.108 * S, 0.21 * S, 0.020 * S, 2, 2.45), matArmor));
    receiverMesh.position.set(0, 0.004 * S, -0.03 * S);
    belcherPitchOffset.add(receiverMesh);

    mountSurfaceDecal('belcher_hazard_stencil', receiverMesh, matHazardDecal, [0.13 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: belcherPitchOffset
    });

    const receiverIntake = makeMesh('belcher_side_vent', makeRecessedPanel(0.022 * S, 0.054 * S, 0.095 * S, 0.010 * S, 0.014 * S, 0.003 * S, { upAxis: '-x' }), matFrame);
    receiverIntake.position.set(-0.054 * S, 0.004 * S, -0.03 * S);
    belcherPitchOffset.add(receiverIntake);

    const receiverButtCap = makeMesh('belcher_breech_cap', makeRoundedBox(0.086 * S, 0.088 * S, 0.042 * S, 0.014 * S, 2, 2.4), matFrame);
    receiverButtCap.position.set(0, 0.004 * S, 0.082 * S);
    belcherPitchOffset.add(receiverButtCap);

    // Top Optical Thermal Sight
    const sightRail = makeMesh('belcher_sight_rail', makeRoundedBox(0.044 * S, 0.024 * S, 0.11 * S, 0.006 * S, 2, 2.3), matFrame);
    sightRail.position.set(0, 0.066 * S, -0.04 * S);
    belcherPitchOffset.add(sightRail);

    const sightTube = makeMesh('belcher_thermal_sight', makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.095 * S], [0.028 * S, 0.105 * S], [0.028 * S, 0.125 * S], [0, 0.125 * S]
    ], 16), matHardware);
    sightTube.rotation.x = -Math.PI * 0.5;
    sightTube.position.set(0, 0.088 * S, 0.015 * S);
    belcherPitchOffset.add(sightTube);

    const sightLens = makeMesh('belcher_sight_lens', makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.008 * S], [0, 0.008 * S]], 14), matCore, false);
    sightLens.rotation.x = -Math.PI * 0.5;
    sightLens.position.set(0, 0.088 * S, -0.106 * S);
    belcherPitchOffset.add(sightLens);

    // Main Combustion Barrel + Flared Belcher Muzzle Cone (oriented along -Z via rotation.x = -PI/2)
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.32, 0],
        [L.rBarrel * 1.32, 0.045 * S],
        [L.rBarrel, 0.055 * S],
        [L.rBarrel, 0.175 * S],
        [L.rBarrel * 1.24, 0.190 * S],
        [L.rBarrel * 1.05, 0.215 * S],
        [L.rMuzzle, 0.275 * S],
        [L.rMuzzle * 1.06, 0.295 * S],
        [L.rMuzzle * 0.82, 0.295 * S],
        [L.rMuzzle * 0.72, 0.235 * S],
        [0, 0.235 * S]
    ], 22);
    const barrelMesh = markNamedPart(makeMesh('belcher_barrel_muzzle', barrelGeo, matFrame));
    barrelMesh.rotation.x = -Math.PI * 0.5;
    barrelMesh.position.set(0, 0.004 * S, -0.12 * S);
    belcherPitchOffset.add(barrelMesh);

    // Brass Heat-Shroud Collar & 6 Radial Cooling Fins
    const shroudCollar = makeMesh('belcher_shroud_collar', makeLatheProfile([
        [0, 0], [L.rBarrel * 1.52, 0], [L.rBarrel * 1.52, 0.024 * S], [0, 0.024 * S]
    ], 18), matHardware);
    shroudCollar.rotation.x = -Math.PI * 0.5;
    shroudCollar.position.set(0, 0.004 * S, -0.255 * S);
    belcherPitchOffset.add(shroudCollar);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const fin = makeMesh(`belcher_cooling_fin_${i + 1}`, makeRoundedBox(0.010 * S, 0.024 * S, 0.145 * S, 0.003 * S, 2, 2.2), matHardware);
        fin.position.set(Math.cos(ang) * L.rBarrel * 1.28, 0.004 * S + Math.sin(ang) * L.rBarrel * 1.28, -0.21 * S);
        fin.rotation.z = ang + Math.PI * 0.5;
        belcherPitchOffset.add(fin);
    }

    // Under-Slung Pilot Igniter Bracket & Curved Pilot Torch Tube
    const igniterPipe = markNamedPart(makeMesh('belcher_igniter_tube', makeTaperedTube([
        [0, -0.044 * S, -0.12 * S],
        [0, -0.056 * S, -0.30 * S],
        [0, -0.048 * S, -0.405 * S],
        [0, -0.026 * S, -0.422 * S]
    ], [0.010 * S, 0.007 * S], 12, 8), matHardware));
    belcherPitchOffset.add(igniterPipe);

    // Glowing Pilot Flame / Thermal Igniter Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', belcherPitchOffset, [0, -0.012 * S, -0.422 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pilotFlameMesh = makeMesh('belcher_pilot_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
    pilotFlameMesh.scale.set(0.85, 1.35, 0.85);
    corePivot.add(pilotFlameMesh);

    // 5. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('muzzle_fx', belcherPitchOffset, [0, 0.004 * S, -0.43 * S], [0, Math.PI, 0], { accepts: ['vfx_muzzle', 'vfx_breath'] });

    addCollider({
        name: 'col_pack_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ + 0.045 * S],
        halfExtents: [L.packW * 0.54, L.packH * 0.56, L.packD * 0.78],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_belcher_cannon',
        type: 'box',
        parentNode: belcherPitchOffset,
        center: [0, 0.015 * S, -0.17 * S],
        halfExtents: [0.068 * S, 0.082 * S, 0.26 * S],
        layer: 'equipment'
    });
    if (hasReserveTank) {
        addCollider({
            name: 'col_reserve_tank',
            type: 'capsule',
            parentNode: packSwayPivot,
            center: [-(L.packW * 0.5 + L.rReserve * 0.95), L.packCenterY - 0.02 * S, L.packCenterZ + 0.012 * S],
            radius: L.rReserve * 1.1,
            height: L.reserveH * 1.1,
            axis: 'y',
            layer: 'equipment'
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