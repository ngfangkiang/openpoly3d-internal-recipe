// Asset: rebreather_oxygen_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Wearable back-mounted diving/EVA rebreather oxygen pack with conformed straps, twin/single tanks & articulated scrubber hatch.

export const meta = {
    id: 'rebreather_oxygen_pack',
    name: 'Rebreather Oxygen Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_hatch', 'pressurized_oxygen'],
    sceneTags: ['backpack', 'wearable', 'scifi', 'underwater', 'diving', 'rebreather', 'oxygen', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_sea_yellow', options: ['deep_sea_yellow', 'tactical_slate', 'eva_white'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        tankCount: { type: 'select', group: 'structure', default: 'twin', options: ['twin', 'single'] },
        hasSideBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Deep-Sea Twin Pack',
            values: { colorway: 'deep_sea_yellow', strapMode: 'worn', tankCount: 'twin', hasSideBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stowed Single',
            values: { colorway: 'tactical_slate', strapMode: 'tucked', tankCount: 'single', hasSideBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'EVA Heavy Rebreather',
            values: { colorway: 'eva_white', strapMode: 'worn', tankCount: 'twin', hasSideBeacon: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Dive Maintenance',
            values: { colorway: 'tactical_slate', strapMode: 'worn', tankCount: 'twin', hasSideBeacon: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'EVA Mono Cylinder',
            values: { colorway: 'eva_white', strapMode: 'tucked', tankCount: 'single', hasSideBeacon: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['diving_visor_helmet', 'underwater_harpoon_gun', 'deep_sea_flare_beacon', 'scuba_diver_explorer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_sea_yellow', 'tactical_slate', 'eva_white'], 'deep_sea_yellow');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const tankCount = pick(options.tankCount, ['twin', 'single'], 'twin');
    const hasSideBeacon = options.hasSideBeacon !== undefined ? Boolean(options.hasSideBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, tankCount, hasSideBeacon, openAmount, nightMode, scale: S });

    const PALETTES = {
        deep_sea_yellow: { primary: '#E8B024', trim: '#2E343D', metal: '#D4A24C', strap: '#3A414A', core: '#00E5FF', accent: '#FF9E2C' },
        tactical_slate: { primary: '#4A5564', trim: '#252A32', metal: '#B8C4D0', strap: '#2D323A', core: '#FF9E2C', accent: '#00E5FF' },
        eva_white: { primary: '#EEF3F8', trim: '#3B424D', metal: '#B8C4D0', strap: '#4C5664', core: '#00E5FF', accent: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_sea_yellow;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const backClear = Math.max(0.012, clr.backClearZ ?? 0.015) * S;
    const L = strictLayout({
        S,
        backClearZ: backClear,
        frameW: 0.28 * S,
        frameH: 0.40 * S,
        frameD: 0.028 * S,
        swayY: 0.14 * S,
        swayZ: backClear + 0.026 * S,
        bodyCenterY: -0.17 * S,
        bodyW: 0.32 * S,
        bodyH: 0.40 * S,
        bodyD: 0.14 * S,
        rTankTwin: 0.066 * S,
        rTankSingle: 0.088 * S,
        tankH: 0.36 * S,
        tankSpacingX: 0.112 * S,
        lidHingeY: 0.026 * S,
        lidHingeZ: 0.022 * S,
        slideMaxY: 0.105 * S,
        rValve: 0.026 * S,
        rGauge: 0.036 * S,
        rBeacon: 0.026 * S,
        rCore: 0.028 * S
    });

    const matPrimary = makeMat('mat_pack_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_pack_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_pack_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.3,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_pack_beacon', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.08,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_decal_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0D1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('O2  98%', 26, 66, w - 52);
        ctx.fillStyle = '#56E39F';
        ctx.fillRect(26, 84, w - 72, 22);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('210 BAR', 26, 152, w - 52);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SCRUB: OK', 26, 198, w - 52);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(26, 214, w - 52, 8);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.22,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    const matGaugeDial = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F6F4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E343D';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, Math.PI * 0.75, Math.PI * 1.15);
        ctx.stroke();
        ctx.strokeStyle = '#2E343D';
        ctx.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
            ctx.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39);
            ctx.stroke();
        }
        ctx.fillStyle = '#2E343D';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + 56, w * 0.45);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#2E343D';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_sea_yellow;
        if (matByName.mat_pack_primary) matByName.mat_pack_primary.color.set(p.primary);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_strap) matByName.mat_pack_strap.color.set(p.strap);
        if (matByName.mat_pack_core) {
            matByName.mat_pack_core.color.set(p.core);
            setDayEmissive(matByName.mat_pack_core, p.core, 0.3);
            setNightEmissive(matByName.mat_pack_core, p.core, 1.5);
        }
        if (matByName.mat_pack_beacon) {
            matByName.mat_pack_beacon.color.set(p.accent);
            setDayEmissive(matByName.mat_pack_beacon, p.accent, 0.25);
            setNightEmissive(matByName.mat_pack_beacon, p.accent, 1.6);
        }
    });

    // 1. Backplate Harness Frame (mounted on animGroup at z = backClearZ)
    const backFrame = markNamedPart(makeMesh(
        'back_frame_plate',
        makeRoundedBox(L.frameW, L.frameH, L.frameD, 0.012 * S, 2, 2.4),
        matTrim
    ));
    backFrame.position.set(0, -0.02 * S, L.backClearZ + L.frameD * 0.5);
    animGroup.add(backFrame);

    for (let i = 0; i < 3; i++) {
        const padY = (0.10 - i * 0.12) * S;
        const cushion = makeMesh(
            `lumbar_cushion_${i + 1}`,
            makeRoundedBox(L.frameW * 0.78, 0.072 * S, 0.018 * S, 0.008 * S, 2, 2.5),
            matStrap
        );
        cushion.position.set(0, padY, L.backClearZ + 0.004 * S);
        animGroup.add(cushion);
    }

    for (const [idx, sx] of [-0.105 * S, 0.105 * S].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const topClasp = makeMesh(
            `harness_clasp_top_${tag}`,
            makeRoundedBox(0.044 * S, 0.042 * S, 0.026 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        topClasp.position.set(sx, 0.145 * S, L.backClearZ + 0.016 * S);
        const botClasp = makeMesh(
            `harness_clasp_bot_${tag}`,
            makeRoundedBox(0.044 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        botClasp.position.set(sx, -0.175 * S, L.backClearZ + 0.016 * S);
        animGroup.add(topClasp, botClasp);
    }

    if (strapMode === 'worn') {
        const strapClear = Math.max(0.016, clr.strapClearance ?? 0.018) * S;
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const startAnchor = [sgn * 0.105 * S, 0.145 * S, L.backClearZ + 0.012 * S];
            const endAnchor = [sgn * 0.125 * S, -0.175 * S, L.backClearZ + 0.012 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                clearance: strapClear,
                strapWidth: 0.042 * S,
                strapThick: 0.011 * S,
                inBackMountSpace: true
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matStrap));
            animGroup.add(strapMesh);
        }
    } else {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const stowedLoop = makeMesh(
                `tucked_strap_loop_${tag}`,
                makeTaperedTube(
                    [
                        [sgn * 0.105 * S, 0.14 * S, L.backClearZ + 0.010 * S],
                        [sgn * 0.125 * S, 0.02 * S, L.backClearZ - 0.004 * S],
                        [sgn * 0.105 * S, -0.17 * S, L.backClearZ + 0.010 * S]
                    ],
                    0.012 * S, 12, 8, { profile: 'strap', aspect: 2.2 }
                ),
                matStrap
            );
            animGroup.add(stowedLoop);
        }
    }

    // 2. Pack Sway Pivot (main articulated assembly with -4 deg back-clip protection)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Central Scrubber Core Spine Housing
    const spineW = tankCount === 'twin' ? 0.125 * S : 0.165 * S;
    const spineChassis = markNamedPart(makeMesh(
        'scrubber_spine_housing',
        makeRoundedBox(spineW, L.bodyH * 0.92, L.bodyD, 0.018 * S, 2, 2.45),
        matPrimary
    ));
    spineChassis.position.set(0, L.bodyCenterY, L.bodyD * 0.52);
    packSwayPivot.add(spineChassis);

    // Lower armored bumper skirt
    const bottomSkirt = makeMesh(
        'pack_bottom_bumper',
        makeRoundedBox(L.bodyW * 0.96, 0.068 * S, L.bodyD * 1.06, 0.016 * S, 2, 2.35),
        matTrim
    );
    bottomSkirt.position.set(0, L.bodyCenterY - L.bodyH * 0.44, L.bodyD * 0.56);
    packSwayPivot.add(bottomSkirt);

    // Recessed telemetry bay on outer +Z spine face
    const telemetryBay = markNamedPart(makeMesh(
        'telemetry_recess_bay',
        makeRecessedPanel(0.105 * S, 0.115 * S, 0.036 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    telemetryBay.position.set(0, L.bodyCenterY + 0.035 * S, L.bodyD + 0.012 * S);
    packSwayPivot.add(telemetryBay);

    mountSurfaceDecal('decal_telemetry_screen', telemetryBay, matTelemetry, [0.076 * S, 0.086 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.016 * S,
        surfaceOffset: 0.004 * S,
        parent: packSwayPivot
    });

    // Status LED strip below telemetry bay
    const statusLed = makeMesh(
        'status_led_strip',
        makeRoundedBox(0.068 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.2),
        matCore,
        false
    );
    statusLed.position.set(0, L.bodyCenterY - 0.048 * S, L.bodyD + 0.018 * S);
    packSwayPivot.add(statusLed);

    // Bottom drainage vent grille on +Z bumper
    const drainVent = makeMesh(
        'drain_vent_grille',
        makeRecessedPanel(0.11 * S, 0.032 * S, 0.022 * S, 0.007 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
        matMetal
    );
    drainVent.position.set(0, L.bodyCenterY - L.bodyH * 0.44, L.bodyD + 0.022 * S);
    packSwayPivot.add(drainVent);

    // 3. Pressurized O2 Tanks (watertight Lathe profiles)
    const buildCylinderTank = (namePrefix, xPos, rTank, zPos) => {
        const halfH = L.tankH * 0.5;
        const tankPairs = [
            [0, -halfH],
            [rTank * 0.72, -halfH],
            [rTank * 0.96, -halfH + 0.018 * S],
            [rTank, -halfH + 0.045 * S],
            [rTank, halfH - 0.068 * S],
            [rTank * 0.90, halfH - 0.035 * S],
            [rTank * 0.62, halfH - 0.012 * S],
            [rTank * 0.34, halfH],
            [rTank * 0.34, halfH + 0.028 * S],
            [0, halfH + 0.028 * S]
        ];
        const tankMesh = markNamedPart(makeMesh(
            `${namePrefix}_body`,
            makeLatheProfile(tankPairs, 18),
            matPrimary
        ));
        tankMesh.position.set(xPos, L.bodyCenterY, zPos);
        packSwayPivot.add(tankMesh);

        // Protective rubber boot cap at bottom of tank
        const bootPairs = [
            [0, -halfH - 0.008 * S],
            [rTank * 0.85, -halfH - 0.008 * S],
            [rTank * 1.05, -halfH + 0.010 * S],
            [rTank * 1.05, -halfH + 0.065 * S],
            [rTank * 0.94, -halfH + 0.065 * S],
            [0, -halfH + 0.055 * S]
        ];
        const bootMesh = makeMesh(`${namePrefix}_boot`, makeLatheProfile(bootPairs, 16), matTrim);
        bootMesh.position.set(xPos, L.bodyCenterY, zPos);
        packSwayPivot.add(bootMesh);

        // Twin retention clamp rings
        for (const [bIdx, bandY] of [L.bodyCenterY + 0.075 * S, L.bodyCenterY - 0.085 * S].entries()) {
            const band = makeMesh(
                `${namePrefix}_clamp_${bIdx + 1}`,
                makeLatheProfile([
                    [0, -0.014 * S],
                    [rTank * 1.08, -0.014 * S],
                    [rTank * 1.08, 0.014 * S],
                    [0, 0.014 * S]
                ], 16),
                matMetal
            );
            band.position.set(xPos, bandY, zPos);
            packSwayPivot.add(band);

            const bolt = makeMesh(
                `${namePrefix}_bolt_${bIdx + 1}`,
                makeRoundedBox(0.022 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2),
                matMetal
            );
            bolt.position.set(xPos, bandY, zPos + rTank * 1.06);
            packSwayPivot.add(bolt);
        }

        // Top brass/steel valve pillar & handwheel
        const valveTopY = L.bodyCenterY + halfH + 0.048 * S;
        const valveStem = makeMesh(
            `${namePrefix}_valve_stem`,
            makeLatheProfile([
                [0, 0],
                [0.018 * S, 0],
                [0.018 * S, 0.042 * S],
                [0.024 * S, 0.046 * S],
                [0.024 * S, 0.064 * S],
                [0, 0.064 * S]
            ], 12),
            matMetal
        );
        valveStem.position.set(xPos, L.bodyCenterY + halfH + 0.012 * S, zPos);
        packSwayPivot.add(valveStem);

        const wheelPts = makeCogPoints(6, L.rValve, L.rValve * 0.72, 0.45);
        const handWheel = makeMesh(
            `${namePrefix}_handwheel`,
            makeBeveledExtrude(wheelPts, 0.014 * S, 0.003 * S, { axis: 'y' }),
            matTrim
        );
        handWheel.position.set(xPos, valveTopY + 0.028 * S, zPos);
        packSwayPivot.add(handWheel);

        return [xPos, valveTopY + 0.004 * S, zPos];
    };

    const tankZ = L.bodyD * 0.62;
    let leftValveAnchor;
    let rightValveAnchor;

    if (tankCount === 'twin') {
        leftValveAnchor = buildCylinderTank('o2_tank_l', -L.tankSpacingX, L.rTankTwin, tankZ);
        rightValveAnchor = buildCylinderTank('o2_tank_r', L.tankSpacingX, L.rTankTwin, tankZ);
        makeStrutBetween('manifold_crossbar', leftValveAnchor, rightValveAnchor, 0.014 * S, matMetal, {
            embed: 0.014 * S, radialSeg: 10, parent: packSwayPivot
        });
    } else {
        const centerValve = buildCylinderTank('o2_tank_center', 0, L.rTankSingle, tankZ + 0.018 * S);
        leftValveAnchor = [-0.075 * S, centerValve[1] - 0.01 * S, tankZ];
        rightValveAnchor = [0.075 * S, centerValve[1] - 0.01 * S, tankZ];

        // Compact side regulator block (-X) & emergency reserve canister (+X) for balanced single-tank silhouette
        const regBlock = markNamedPart(makeMesh(
            'single_regulator_module',
            makeRoundedBox(0.068 * S, 0.16 * S, 0.076 * S, 0.014 * S, 2, 2.4),
            matTrim
        ));
        regBlock.position.set(-0.118 * S, L.bodyCenterY + 0.03 * S, tankZ - 0.01 * S);
        packSwayPivot.add(regBlock);

        const spareCan = makeMesh(
            'emergency_purge_canister',
            makeLatheProfile([
                [0, -0.08 * S],
                [0.034 * S, -0.08 * S],
                [0.036 * S, 0.06 * S],
                [0.018 * S, 0.085 * S],
                [0, 0.085 * S]
            ], 14),
            matMetal
        );
        spareCan.position.set(0.118 * S, L.bodyCenterY - 0.02 * S, tankZ - 0.008 * S);
        packSwayPivot.add(spareCan);

        makeStrutBetween('single_manifold_l', centerValve, [-0.11 * S, L.bodyCenterY + 0.10 * S, tankZ - 0.01 * S], 0.012 * S, matMetal, {
            embed: 0.014 * S, radialSeg: 8, parent: packSwayPivot
        });
        makeStrutBetween('single_manifold_r', centerValve, [0.11 * S, L.bodyCenterY + 0.055 * S, tankZ - 0.008 * S], 0.012 * S, matMetal, {
            embed: 0.014 * S, radialSeg: 8, parent: packSwayPivot
        });
    }

    // 4. Corrugated Over-Shoulder Rebreather Hoses
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const hoseStart = [sgn * 0.085 * S, L.bodyCenterY + L.tankH * 0.48, tankZ - 0.01 * S];
        const hosePts = [
            hoseStart,
            [sgn * 0.115 * S, L.bodyCenterY + L.tankH * 0.62, tankZ - 0.02 * S],
            [sgn * 0.122 * S, L.bodyCenterY + L.tankH * 0.65, -0.025 * S],
            [sgn * 0.112 * S, L.bodyCenterY + L.tankH * 0.44, -0.075 * S]
        ];
        const hoseMesh = markNamedPart(makeMesh(
            `breather_hose_${tag}`,
            makeTaperedTube(hosePts, [0.019 * S, 0.021 * S, 0.020 * S, 0.017 * S], 18, 10),
            matTrim
        ));
        packSwayPivot.add(hoseMesh);

        const coupling = makeMesh(
            `hose_coupling_${tag}`,
            makeLatheProfile([
                [0, -0.016 * S],
                [0.023 * S, -0.016 * S],
                [0.025 * S, 0.014 * S],
                [0, 0.014 * S]
            ], 12),
            matMetal
        );
        coupling.position.set(hosePts[3][0], hosePts[3][1], hosePts[3][2]);
        coupling.rotation.x = Math.PI * 0.15;
        packSwayPivot.add(coupling);
    }

    // 5. Articulated Top Scrubber Hatch (`flap_lid_pivot`)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-105, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * 1.45, 0, 0]
    });

    const lidW = tankCount === 'twin' ? 0.145 * S : 0.155 * S;
    const lidD = 0.118 * S;
    const lidPlate = markNamedPart(makeMesh(
        'scrubber_hatch_lid',
        makeRoundedBox(lidW, 0.026 * S, lidD, 0.009 * S, 2, 2.4),
        matPrimary
    ));
    lidPlate.position.set(0, 0.008 * S, lidD * 0.46);
    flapLidOffset.add(lidPlate);

    const lidHandle = makeMesh(
        'hatch_carry_handle',
        makeTaperedTube(
            [
                [-0.038 * S, 0.018 * S, lidD * 0.46],
                [-0.032 * S, 0.044 * S, lidD * 0.46],
                [0.032 * S, 0.044 * S, lidD * 0.46],
                [0.038 * S, 0.018 * S, lidD * 0.46]
            ],
            0.008 * S, 12, 8
        ),
        matMetal
    );
    const lidLatch = makeMesh(
        'hatch_front_latch',
        makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.2),
        matMetal
    );
    lidLatch.position.set(0, -0.004 * S, lidD * 0.94);
    flapLidOffset.add(lidHandle, lidLatch);

    // 6. Prismatic Sliding CO2 Scrubber Canister (`pouch_slide_pivot` + `core_pivot`)
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.lidHingeY - 0.065 * S, L.bodyD * 0.54], {
        role: 'canister_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.slideMaxY] },
        defaultOpenRatio: openAmount
    }));

    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * L.slideMaxY, 0]
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pouchSlideOffset, [0, 0.022 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCell = makeMesh(
        'o2_scrubber_core_cell',
        makeLatheProfile([
            [0, -0.045 * S],
            [L.rCore * 0.78, -0.045 * S],
            [L.rCore * 0.78, 0.045 * S],
            [0, 0.045 * S]
        ], 14),
        matCore,
        false
    );
    corePivot.add(coreCell);

    const glassSleeve = makeMesh(
        'scrubber_glass_sleeve',
        makeLatheProfile([
            [0, -0.052 * S],
            [L.rCore * 1.18, -0.052 * S],
            [L.rCore * 1.18, 0.052 * S],
            [0, 0.052 * S]
        ], 16),
        matGlass,
        false
    );
    glassSleeve.position.set(0, 0.022 * S, 0);

    const canisterCapTop = makeMesh(
        'scrubber_canister_cap_top',
        makeLatheProfile([
            [0, 0],
            [L.rCore * 1.32, 0],
            [L.rCore * 1.32, 0.016 * S],
            [0, 0.016 * S]
        ], 14),
        matMetal
    );
    canisterCapTop.position.set(0, 0.072 * S, 0);
    pouchSlideOffset.add(glassSleeve, canisterCapTop);

    // 7. Hero Asymmetry: Left (-X) Submersible Pressure Gauge (SPG)
    const gaugeGroup = makeGroup('pressure_gauge_assembly');
    const gaugeX = -(tankCount === 'twin' ? L.tankSpacingX + L.rTankTwin + 0.018 * S : 0.145 * S);
    const gaugeY = L.bodyCenterY - 0.115 * S;
    const gaugeZ = tankZ + 0.022 * S;

    const gaugeWhip = makeMesh(
        'pressure_gauge_whip',
        makeTaperedTube(
            [
                [gaugeX + 0.045 * S, gaugeY + 0.055 * S, gaugeZ - 0.032 * S],
                [gaugeX + 0.010 * S, gaugeY + 0.038 * S, gaugeZ - 0.008 * S],
                [gaugeX, gaugeY + 0.012 * S, gaugeZ]
            ],
            0.009 * S, 10, 8
        ),
        matTrim
    );
    packSwayPivot.add(gaugeWhip);

    const gaugeHousing = markNamedPart(makeMesh(
        'pressure_gauge_housing',
        makeLatheProfile([
            [0, -0.016 * S],
            [L.rGauge, -0.016 * S],
            [L.rGauge * 1.08, -0.006 * S],
            [L.rGauge * 1.08, 0.014 * S],
            [L.rGauge * 0.96, 0.018 * S],
            [0, 0.018 * S]
        ], 18),
        matMetal
    ));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeGroup.add(gaugeHousing);
    gaugeGroup.position.set(gaugeX, gaugeY, gaugeZ);
    gaugeGroup.rotation.set(-0.18, -0.28, 0.12);
    packSwayPivot.add(gaugeGroup);

    const dialDia = L.rGauge * 1.72;
    mountSurfaceDecal('decal_pressure_gauge', gaugeHousing, matGaugeDial, [dialDia, dialDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035 * S,
        parent: gaugeGroup
    });

    // 8. Hero Asymmetry: Right (+X) Side Dive Strobe Beacon & Line Reel
    if (hasSideBeacon) {
        const sideX = tankCount === 'twin' ? L.tankSpacingX + L.rTankTwin + 0.020 * S : 0.152 * S;
        const beaconY = L.bodyCenterY + 0.065 * S;
        const beaconZ = tankZ + 0.006 * S;

        makeStrutBetween(
            'beacon_mount_arm',
            [sideX - 0.038 * S, beaconY, beaconZ - 0.012 * S],
            [sideX + 0.006 * S, beaconY, beaconZ],
            0.012 * S,
            matMetal,
            { embed: 0.012 * S, radialSeg: 8, parent: packSwayPivot }
        );

        const beaconBase = markNamedPart(makeMesh(
            'dive_beacon_housing',
            makeLatheProfile([
                [0, -0.036 * S],
                [L.rBeacon, -0.036 * S],
                [L.rBeacon * 1.05, 0.018 * S],
                [L.rBeacon * 0.88, 0.024 * S],
                [0, 0.024 * S]
            ], 14),
            matTrim
        ));
        beaconBase.position.set(sideX + 0.010 * S, beaconY, beaconZ);
        packSwayPivot.add(beaconBase);

        const beaconBulb = makeMesh(
            'dive_beacon_emitter',
            makeLatheProfile([
                [0, 0],
                [L.rBeacon * 0.60, 0],
                [L.rBeacon * 0.56, 0.024 * S],
                [0, 0.032 * S]
            ], 12),
            matBeacon,
            false
        );
        beaconBulb.position.set(sideX + 0.010 * S, beaconY + 0.020 * S, beaconZ);
        packSwayPivot.add(beaconBulb);

        const beaconDome = makeMesh(
            'dive_beacon_lens',
            makeLatheProfile([
                [0, 0],
                [L.rBeacon * 0.92, 0],
                [L.rBeacon * 0.86, 0.024 * S],
                [L.rBeacon * 0.52, 0.042 * S],
                [0, 0.046 * S]
            ], 14),
            matGlass,
            false
        );
        beaconDome.position.set(sideX + 0.010 * S, beaconY + 0.020 * S, beaconZ);
        packSwayPivot.add(beaconDome);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOffset, [0, 0.022 * S, lidD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_exhaust', packSwayPivot, [0, L.bodyCenterY - L.bodyH * 0.44, L.bodyD + 0.036 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

    addCollider({
        name: 'col_pack_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.02 * S, L.backClearZ + L.frameD * 0.5],
        halfExtents: [L.frameW * 0.5, L.frameH * 0.5, L.frameD * 0.65],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyD * 0.62],
        halfExtents: [L.bodyW * 0.58, L.bodyH * 0.54, L.bodyD * 0.62],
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