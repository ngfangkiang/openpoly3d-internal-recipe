// Asset: hydration_pack_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'hydration_pack_backpack',
    name: 'Hydration Pack Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'openable_flap', 'hydration_hose'],
    sceneTags: ['backpack', 'hydration_pack', 'outdoor', 'wearable', 'back_mount', 'hiking'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'alpine_cobalt',
            options: ['alpine_cobalt', 'trail_olive', 'canyon_ember']
        },
        strapMode: {
            type: 'select',
            group: 'proportion',
            default: 'worn',
            options: ['worn', 'tucked']
        },
        packDepth: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.25,
            step: 0.05
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        hasSideGear: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Alpine Trail Hero',
            values: {
                colorway: 'alpine_cobalt',
                strapMode: 'worn',
                packDepth: 1.0,
                openAmount: 0.0,
                hasSideGear: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Tucked Runner',
            values: {
                colorway: 'trail_olive',
                strapMode: 'tucked',
                packDepth: 0.8,
                openAmount: 0.0,
                hasSideGear: false,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Expedition Full Load',
            values: {
                colorway: 'canyon_ember',
                strapMode: 'worn',
                packDepth: 1.25,
                openAmount: 0.2,
                hasSideGear: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Refill Beacon',
            values: {
                colorway: 'alpine_cobalt',
                strapMode: 'worn',
                packDepth: 1.05,
                openAmount: 0.6,
                hasSideGear: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Trail Olive Stowed',
            values: {
                colorway: 'trail_olive',
                strapMode: 'tucked',
                packDepth: 1.15,
                openAmount: 0.0,
                hasSideGear: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'trail_ranger_character',
        'insulated_camp_canteen',
        'alpine_trekking_poles',
        'solar_trail_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cobalt', 'trail_olive', 'canyon_ember'], 'alpine_cobalt');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packDepth = clamp(options.packDepth, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, strapMode, packDepth, openAmount, hasSideGear, nightMode, scale: S });

    const PALETTES = {
        alpine_cobalt: {
            primary: '#2F6FD6',
            trim: '#3A414A',
            strap: '#2B323B',
            accent: '#FF9E2C',
            hardware: '#B8C4D0',
            water: '#38C6F4',
            flask: '#D4A24C',
            roll: '#56A846',
            beacon: '#FF5722'
        },
        trail_olive: {
            primary: '#3B8C5A',
            trim: '#353D3A',
            strap: '#2E3532',
            accent: '#E2A83B',
            hardware: '#6B7480',
            water: '#4DD0E1',
            flask: '#B8C4D0',
            roll: '#9C6B3F',
            beacon: '#FF9E2C'
        },
        canyon_ember: {
            primary: '#C93B4B',
            trim: '#3A414A',
            strap: '#2F343C',
            accent: '#E2C285',
            hardware: '#B8C4D0',
            water: '#00E5FF',
            flask: '#525964',
            roll: '#D4A24C',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        backClearZ: Math.max(0.012 * S, (clr.backClearZ || 0.018) * S),
        padW: 0.25 * S,
        padH: 0.42 * S,
        padD: 0.028 * S,
        bodyW: 0.28 * S,
        bodyH: 0.44 * S,
        bodyD: 0.145 * S * packDepth,
        swayPivotY: 0.14 * S,
        swayPivotZ: 0.030 * S,
        pocketW: 0.21 * S,
        pocketH: 0.20 * S,
        pocketD: 0.052 * S * packDepth,
        lidThick: 0.044 * S,
        strapX: Math.min(0.115 * S, Math.max(0.088 * S, (clr.torsoHalfW || 0.15) * 0.68 * S)),
        strapTopY: 0.165 * S,
        strapBotY: -0.155 * S,
        rHose: 0.011 * S,
        rFlask: 0.036 * S,
        flaskH: 0.175 * S,
        rRoll: 0.034 * S,
        rollH: 0.185 * S,
        rBeacon: 0.022 * S
    });

    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', {
        color: pal.primary,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'rubber',
        weathering: 'subtle'
    });
    const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matAccent = makeMat('mat_pack_accent', 'cloth_accent', {
        color: pal.accent,
        roughness: 0.62,
        metalness: 0.04,
        microKind: 'cloth'
    });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matHose = makeMat('mat_hose_rubber', 'secondary_trim', {
        color: '#2B3440',
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matWater = makeMat('mat_bladder_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
    });
    const matWaterCore = makeMat('mat_bladder_core', 'emissive_core', {
        color: pal.water,
        roughness: 0.18,
        metalness: 0.06,
        emissive: pal.water,
        emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: pal.water,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.water,
        nightEmissiveIntensity: 0.45
    });
    const matFlask = makeMat('mat_trail_flask', 'metal_hardware', {
        color: pal.flask,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matRoll = makeMat('mat_tarp_roll', 'cloth_accent', {
        color: pal.roll,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_beacon_led', 'emissive_core', {
        color: pal.beacon,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.beacon,
        emissiveIntensity: nightMode ? 1.5 : 0.18,
        dayEmissive: pal.beacon,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.beacon,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_trail_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.16, w * 0.84, h * 0.68, w * 0.12);
        ctx.fill();
        ctx.lineWidth = w * 0.035;
        ctx.strokeStyle = pal.accent;
        ctx.stroke();

        ctx.fillStyle = pal.water;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.45);
        ctx.quadraticCurveTo(cx + rOuter * 0.32, cy - rOuter * 0.02, cx, cy + rOuter * 0.12);
        ctx.quadraticCurveTo(cx - rOuter * 0.32, cy - rOuter * 0.02, cx, cy - rOuter * 0.45);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H2O · 3.0L', cx, h * 0.68, w * 0.72);
    }, {
        width: 512,
        height: 512,
        roughness: 0.74,
        metalness: 0.02,
        alphaTest: 0.35,
        transparent: true,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.primary);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_pack_accent) matByName.mat_pack_accent.color.set(p.accent);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_bladder_water) matByName.mat_bladder_water.color.set(p.water);
        if (matByName.mat_trail_flask) matByName.mat_trail_flask.color.set(p.flask);
        if (matByName.mat_tarp_roll) matByName.mat_tarp_roll.color.set(p.roll);
        if (matByName.mat_bladder_core) {
            matByName.mat_bladder_core.color.set(p.water);
            setDayEmissive(matByName.mat_bladder_core, p.water, 0.08);
            setNightEmissive(matByName.mat_bladder_core, p.water, 0.45);
        }
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_led, p.beacon, 0.18);
            setNightEmissive(matByName.mat_beacon_led, p.beacon, 1.5);
        }
    });

    // ---- 1. Back Harness Pad & Straps (Static on animGroup, mounting face at z = 0 facing -Z) ----
    const backPad = markNamedPart(makeMesh(
        'back_eva_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.014 * S, 2, 2.4),
        matTrim
    ));
    backPad.position.set(0, 0, L.padD * 0.5 + 0.004 * S);
    animGroup.add(backPad);

    for (let i = 0; i < 3; i++) {
        const ribY = (1 - i) * 0.125 * S;
        const rib = makeMesh(
            `back_vent_rib_${i + 1}`,
            makeRoundedBox(L.padW * 0.82, 0.056 * S, 0.014 * S, 0.006 * S, 2, 2.3),
            matStrap
        );
        rib.position.set(0, ribY, 0.009 * S);
        animGroup.add(rib);
    }

    const haulHandle = markNamedPart(makeMesh(
        'top_haul_handle',
        makeTaperedTube([
            [-0.062 * S, L.padH * 0.46, L.padD * 0.65],
            [-0.048 * S, L.padH * 0.58, L.padD * 0.85],
            [0, L.padH * 0.61, L.padD * 0.90],
            [0.048 * S, L.padH * 0.58, L.padD * 0.85],
            [0.062 * S, L.padH * 0.46, L.padD * 0.65]
        ], 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.48, normalHint: [0, 0, 1] }),
        matStrap
    ));
    animGroup.add(haulHandle);

    const strapAnchorZ = L.padD * 0.55;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const sx = sgn * L.strapX;

        const topDring = makeMesh(
            `strap_anchor_top_${side}`,
            makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            matHardware
        );
        topDring.position.set(sx, L.strapTopY, strapAnchorZ);
        const botDring = makeMesh(
            `strap_anchor_bot_${side}`,
            makeRoundedBox(0.034 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            matHardware
        );
        botDring.position.set(sx, L.strapBotY, strapAnchorZ);
        animGroup.add(topDring, botDring);

        if (strapMode === 'worn') {
            const shoulderStrapGeo = makeTorsoConformedStrap(
                clr,
                [sx, L.strapTopY, strapAnchorZ],
                [sx, L.strapBotY, strapAnchorZ],
                {
                    mode: 'over_shoulder',
                    strapWidth: 0.042 * S,
                    strapThick: 0.011 * S,
                    clearance: 0.014 * S,
                    inBackMountSpace: true,
                    zeroOrigin: false
                }
            );
            const shoulderStrap = markNamedPart(makeMesh(`shoulder_strap_${side}`, shoulderStrapGeo, matStrap));
            animGroup.add(shoulderStrap);
        } else {
            const tuckedPts = [
                [sx, L.strapTopY, strapAnchorZ],
                [sx + sgn * 0.018 * S, 0.06 * S, strapAnchorZ + 0.018 * S],
                [sx + sgn * 0.014 * S, -0.05 * S, strapAnchorZ + 0.016 * S],
                [sx, L.strapBotY, strapAnchorZ]
            ];
            const tuckedStrap = markNamedPart(makeMesh(
                `tucked_strap_${side}`,
                makeTaperedTube(tuckedPts, 0.018 * S, 12, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] }),
                matStrap
            ));
            const stowBuckle = makeMesh(
                `tucked_buckle_${side}`,
                makeRoundedBox(0.038 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.3),
                matHardware
            );
            stowBuckle.position.set(sx + sgn * 0.015 * S, 0.0, strapAnchorZ + 0.020 * S);
            animGroup.add(tuckedStrap, stowBuckle);
        }
    }

    if (strapMode === 'worn') {
        const chestStrapGeo = makeTorsoConformedStrap(
            clr,
            [-L.strapX, 0.04 * S, strapAnchorZ],
            [L.strapX, 0.04 * S, strapAnchorZ],
            {
                mode: 'cross_chest',
                strapWidth: 0.026 * S,
                strapThick: 0.009 * S,
                clearance: 0.018 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            }
        );
        const chestStrap = markNamedPart(makeMesh('sternum_chest_strap', chestStrapGeo, matAccent));
        animGroup.add(chestStrap);
    }

    // ---- 2. Main Pack Body (Parented to pack_sway_pivot with strict -4 deg cap) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const bodyCenterY = -L.swayPivotY;
    const bodyCenterZ = L.bodyD * 0.5 + 0.006 * S;

    const mainShell = markNamedPart(makeMesh(
        'pack_main_shell',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.034 * S, 2, 2.35, 0.88),
        matFabric
    ));
    mainShell.position.set(0, bodyCenterY, bodyCenterZ);
    packSwayPivot.add(mainShell);

    const bottomBootH = 0.095 * S;
    const bottomBoot = markNamedPart(makeMesh(
        'pack_bottom_boot',
        makeRoundedBox(L.bodyW + 0.014 * S, bottomBootH, L.bodyD + 0.012 * S, 0.026 * S, 2, 2.35),
        matTrim
    ));
    bottomBoot.position.set(0, bodyCenterY - L.bodyH * 0.5 + bottomBootH * 0.44, bodyCenterZ);
    packSwayPivot.add(bottomBoot);

    // Top recessed hydration reservoir bay (revealed when flap_lid_pivot opens)
    const topRimY = bodyCenterY + L.bodyH * 0.5;
    const bayW = L.bodyW * 0.74;
    const bayD = L.bodyD * 0.74;
    const bayH = 0.048 * S;
    const reservoirBay = markNamedPart(makeMesh(
        'reservoir_bay_recess',
        makeRecessedPanel(bayW, bayH, bayD, 0.018 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' }),
        matTrim
    ));
    reservoirBay.position.set(0, topRimY - bayH * 0.35, bodyCenterZ);
    packSwayPivot.add(reservoirBay);

    // Internal water bladder sleeve & fill cap inside recessed bay
    const bladderCore = makeMesh(
        'hydration_bladder_core',
        makeRoundedBox(bayW * 0.74, 0.042 * S, bayD * 0.68, 0.012 * S, 2, 2.3),
        matWaterCore
    );
    bladderCore.position.set(0, topRimY - 0.016 * S, bodyCenterZ);
    const bladderShell = markNamedPart(makeMesh(
        'hydration_bladder_shell',
        makeRoundedBox(bayW * 0.79, 0.048 * S, bayD * 0.73, 0.014 * S, 2, 2.3),
        matWater,
        false
    ));
    bladderShell.position.set(0, topRimY - 0.015 * S, bodyCenterZ);

    const fillCapGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.028 * S, 0.010 * S],
        [0.026 * S, 0.022 * S],
        [0.020 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 14);
    const bladderCap = markNamedPart(makeMesh('bladder_fill_cap', fillCapGeo, matAccent));
    bladderCap.position.set(-0.024 * S, topRimY + 0.002 * S, bodyCenterZ + 0.008 * S);
    packSwayPivot.add(bladderCore, bladderShell, bladderCap);

    // Front outer gear pocket + zipper welt + 512px trail decal
    const frontPocketZ = bodyCenterZ + L.bodyD * 0.5 + L.pocketD * 0.36;
    const frontPocketY = bodyCenterY - 0.025 * S;
    const frontPocket = markNamedPart(makeMesh(
        'front_gear_pocket',
        makeRoundedBox(L.pocketW, L.pocketH, L.pocketD, 0.020 * S, 2, 2.35, 0.92),
        matFabric
    ));
    frontPocket.position.set(0, frontPocketY, frontPocketZ);
    packSwayPivot.add(frontPocket);

    const zipPts = [
        [-L.pocketW * 0.44, frontPocketY - L.pocketH * 0.15, frontPocketZ + L.pocketD * 0.38],
        [-L.pocketW * 0.42, frontPocketY + L.pocketH * 0.34, frontPocketZ + L.pocketD * 0.42],
        [0, frontPocketY + L.pocketH * 0.42, frontPocketZ + L.pocketD * 0.44],
        [L.pocketW * 0.42, frontPocketY + L.pocketH * 0.34, frontPocketZ + L.pocketD * 0.42],
        [L.pocketW * 0.44, frontPocketY - L.pocketH * 0.15, frontPocketZ + L.pocketD * 0.38]
    ];
    const zipWelt = makeMesh(
        'front_pocket_zip_welt',
        makeTaperedTube(zipPts, 0.0065 * S, 16, 6),
        matTrim
    );
    const zipPullL = makeMesh(
        'zip_pull_l',
        makeRoundedBox(0.012 * S, 0.028 * S, 0.008 * S, 0.003 * S, 2, 2.2),
        matAccent
    );
    zipPullL.position.set(-0.022 * S, frontPocketY + L.pocketH * 0.38, frontPocketZ + L.pocketD * 0.48);
    zipPullL.rotation.z = 0.22;
    const zipPullR = makeMesh(
        'zip_pull_r',
        makeRoundedBox(0.012 * S, 0.028 * S, 0.008 * S, 0.003 * S, 2, 2.2),
        matAccent
    );
    zipPullR.position.set(0.022 * S, frontPocketY + L.pocketH * 0.38, frontPocketZ + L.pocketD * 0.48);
    zipPullR.rotation.z = -0.22;
    packSwayPivot.add(zipWelt, zipPullL, zipPullR);

    mountSurfaceDecal('trail_patch_decal', frontPocket, matPatchDecal, [L.pocketW * 0.56, L.pocketH * 0.46], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.012 * S],
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // Criss-cross shock-cord bungee net on outer face
    const bungeeZ = frontPocketZ + L.pocketD * 0.5 + 0.008 * S;
    const bx = L.pocketW * 0.38;
    const byTop = frontPocketY + L.pocketH * 0.24;
    const byBot = frontPocketY - L.pocketH * 0.32;
    const bungeeA = makeMesh(
        'bungee_cord_a',
        makeTaperedTube([
            [-bx, byTop, bungeeZ - 0.010 * S],
            [0, (byTop + byBot) * 0.5, bungeeZ + 0.006 * S],
            [bx, byBot, bungeeZ - 0.010 * S]
        ], 0.0045 * S, 10, 6),
        matAccent
    );
    const bungeeB = makeMesh(
        'bungee_cord_b',
        makeTaperedTube([
            [bx, byTop, bungeeZ - 0.010 * S],
            [0, (byTop + byBot) * 0.5, bungeeZ + 0.012 * S],
            [-bx, byBot, bungeeZ - 0.010 * S]
        ], 0.0045 * S, 10, 6),
        matAccent
    );
    const cordToggle = makeMesh(
        'bungee_cord_toggle',
        makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.3),
        matHardware
    );
    cordToggle.position.set(0, (byTop + byBot) * 0.5, bungeeZ + 0.010 * S);
    packSwayPivot.add(bungeeA, bungeeB, cordToggle);

    // Side compression straps & buckles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const compX = sgn * (L.bodyW * 0.5 + 0.006 * S);
        const compStrap = makeMesh(
            `side_comp_strap_${side}`,
            makeTaperedTube([
                [compX - sgn * 0.012 * S, bodyCenterY + 0.02 * S, bodyCenterZ - L.bodyD * 0.34],
                [compX + sgn * 0.004 * S, bodyCenterY + 0.02 * S, bodyCenterZ],
                [compX - sgn * 0.012 * S, bodyCenterY + 0.02 * S, bodyCenterZ + L.bodyD * 0.34]
            ], 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [sgn, 0, 0] }),
            matStrap
        );
        const compBuckle = makeMesh(
            `side_comp_buckle_${side}`,
            makeRoundedBox(0.014 * S, 0.030 * S, 0.036 * S, 0.004 * S, 2, 2.3),
            matHardware
        );
        compBuckle.position.set(compX + sgn * 0.005 * S, bodyCenterY + 0.02 * S, bodyCenterZ + 0.006 * S);
        packSwayPivot.add(compStrap, compBuckle);
    }

    // Localized rear trail safety beacon (emissive accent <= 10%)
    const beaconY = bodyCenterY - L.bodyH * 0.34;
    const beaconZ = bodyCenterZ + L.bodyD * 0.5 + 0.012 * S;
    const beaconHousing = markNamedPart(makeMesh(
        'trail_beacon_housing',
        makeRoundedBox(0.068 * S, 0.044 * S, 0.026 * S, 0.009 * S, 2, 2.4),
        matTrim
    ));
    beaconHousing.position.set(0, beaconY, beaconZ);
    const beaconLens = markNamedPart(makeMesh(
        'trail_beacon_lens',
        makeRoundedBox(0.046 * S, 0.022 * S, 0.014 * S, 0.006 * S, 2, 2.3),
        matBeacon,
        false
    ));
    beaconLens.position.set(0, beaconY, beaconZ + 0.012 * S);
    packSwayPivot.add(beaconHousing, beaconLens);

    // ---- 3. Hinged Top Reservoir Flap Lid (flap_lid_pivot -> flap_lid_offset) ----
    const lidHingeY = topRimY + 0.004 * S;
    const lidHingeZ = bodyCenterZ - L.bodyD * 0.44;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, lidHingeY, lidHingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const lidOpenRad = -openAmount * (Math.PI * 0.56);
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [lidOpenRad, 0, 0] });

    const lidW = L.bodyW * 0.94;
    const lidD = L.bodyD * 1.06;
    const lidCap = markNamedPart(makeMesh(
        'flap_lid_cap',
        makeRoundedBox(lidW, L.lidThick, lidD, 0.018 * S, 2, 2.45),
        matFabric
    ));
    lidCap.position.set(0, L.lidThick * 0.48, lidD * 0.46);

    const lidCrownStripe = makeMesh(
        'flap_lid_crown_stripe',
        makeRoundedBox(lidW * 0.56, 0.012 * S, lidD * 0.54, 0.005 * S, 2, 2.3),
        matAccent
    );
    lidCrownStripe.position.set(0, L.lidThick + 0.002 * S, lidD * 0.44);

    const lidTongue = makeMesh(
        'flap_lid_latch_tongue',
        makeRoundedBox(0.044 * S, 0.068 * S, 0.016 * S, 0.006 * S, 2, 2.3),
        matStrap
    );
    lidTongue.position.set(0, -0.018 * S, lidD * 0.95);

    const lidBuckle = makeMesh(
        'flap_lid_buckle',
        makeRoundedBox(0.048 * S, 0.034 * S, 0.020 * S, 0.006 * S, 2, 2.3),
        matHardware
    );
    lidBuckle.position.set(0, -0.042 * S, lidD * 0.96);

    const hoseGrommet = makeMesh(
        'hose_port_grommet',
        makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.019 * S, 0.010 * S],
            [0.015 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 12),
        matTrim
    );
    hoseGrommet.position.set(lidW * 0.34, L.lidThick * 0.85, lidD * 0.24);
    flapLidOffset.add(lidCap, lidCrownStripe, lidTongue, lidBuckle, hoseGrommet);

    // ---- 4. Articulated Hydration Hose & Bite Valve (hose_valve_pivot) ----
    const hoseExitPos = [L.bodyW * 0.38, topRimY - 0.015 * S, bodyCenterZ - L.bodyD * 0.24];
    const hoseValvePivot = markNamedPart(mountPivotAtLocal('hose_valve_pivot', packSwayPivot, hoseExitPos, {
        role: 'hose_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 18], z: [-15, 15] }
    }));

    const hosePts = [
        [0, 0, 0],
        [0.045 * S, 0.052 * S, -0.012 * S],
        [0.056 * S, 0.062 * S, -0.088 * S],
        [0.036 * S, 0.018 * S, -0.165 * S],
        [0.012 * S, -0.068 * S, -0.195 * S]
    ];
    const hoseTube = markNamedPart(makeMesh(
        'hydration_hose_tube',
        makeTaperedTube(hosePts, L.rHose, 20, 8),
        matHose
    ));

    const valveTip = hosePts[hosePts.length - 1];
    const valveCollar = makeMesh(
        'bite_valve_collar',
        makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.015 * S, 0.018 * S],
            [0.012 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 12),
        matHardware
    );
    valveCollar.position.set(valveTip[0], valveTip[1] - 0.012 * S, valveTip[2]);

    const biteNozzle = markNamedPart(makeMesh(
        'bite_valve_nozzle',
        makeLatheProfile([
            [0, 0],
            [0.011 * S, 0],
            [0.012 * S, 0.016 * S],
            [0.008 * S, 0.034 * S],
            [0, 0.036 * S]
        ], 12),
        matAccent
    ));
    biteNozzle.position.set(valveTip[0], valveTip[1] - 0.016 * S, valveTip[2] - 0.004 * S);
    biteNozzle.rotation.x = -Math.PI * 0.42;

    const hoseClip = makeMesh(
        'hose_magnetic_clip',
        makeRoundedBox(0.024 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.3),
        matAccent
    );
    hoseClip.position.set(0.026 * S, -0.025 * S, -0.180 * S);
    hoseValvePivot.add(hoseTube, valveCollar, biteNozzle, hoseClip);

    // ---- 5. Asymmetric Outdoor Side Gear Cluster (hasSideGear structure knob) ----
    if (hasSideGear) {
        const gearTiltL = (rand() - 0.5) * 0.06;
        const gearTiltR = (rand() - 0.5) * 0.06;

        // Left side (-X): Mesh sleeve + insulated trail flask
        const leftGearGroup = makeGroup('side_flask_assembly');
        leftGearGroup.position.set(-(L.bodyW * 0.5 + L.rFlask * 0.72), bodyCenterY - 0.085 * S, bodyCenterZ + 0.008 * S);
        leftGearGroup.rotation.z = 0.05 + gearTiltL;

        const meshSleeve = makeMesh(
            'side_mesh_sleeve',
            makeRoundedBox(L.rFlask * 2.15, L.flaskH * 0.56, L.rFlask * 2.15, 0.014 * S, 2, 2.3),
            matTrim
        );
        meshSleeve.position.set(0, -L.flaskH * 0.22, 0);

        const flaskGeo = makeLatheProfile([
            [0, 0],
            [L.rFlask * 0.88, 0],
            [L.rFlask, 0.014 * S],
            [L.rFlask, L.flaskH * 0.72],
            [L.rFlask * 0.68, L.flaskH * 0.86],
            [L.rFlask * 0.64, L.flaskH],
            [0, L.flaskH]
        ], 16);
        const flaskBody = markNamedPart(makeMesh('side_trail_flask', flaskGeo, matFlask));
        flaskBody.position.set(0, -L.flaskH * 0.48, 0);

        const flaskCapGeo = makeLatheProfile([
            [0, 0],
            [L.rFlask * 0.72, 0],
            [L.rFlask * 0.74, 0.024 * S],
            [L.rFlask * 0.66, 0.028 * S],
            [0, 0.028 * S]
        ], 14);
        const flaskCap = makeMesh('side_flask_cap', flaskCapGeo, matTrim);
        flaskCap.position.set(0, L.flaskH * 0.50, 0);
        leftGearGroup.add(meshSleeve, flaskBody, flaskCap);
        packSwayPivot.add(leftGearGroup);

        // Right side (+X): Rolled rain poncho + twin cinch straps + clipped carabiner
        const rightGearGroup = makeGroup('side_poncho_assembly');
        rightGearGroup.position.set(L.bodyW * 0.5 + L.rRoll * 0.70, bodyCenterY - 0.065 * S, bodyCenterZ - 0.004 * S);
        rightGearGroup.rotation.z = -0.04 + gearTiltR;

        const rollGeo = makeLatheProfile([
            [0, 0],
            [L.rRoll * 0.86, 0],
            [L.rRoll, 0.014 * S],
            [L.rRoll * 0.96, L.rollH * 0.5],
            [L.rRoll, L.rollH - 0.014 * S],
            [L.rRoll * 0.86, L.rollH],
            [0, L.rollH]
        ], 14);
        const ponchoRoll = markNamedPart(makeMesh('side_poncho_roll', rollGeo, matRoll));
        ponchoRoll.position.set(0, -L.rollH * 0.5, 0);

        for (let k = 0; k < 2; k++) {
            const bandY = (k === 0 ? 0.24 : -0.24) * L.rollH;
            const cinchBand = makeMesh(
                `poncho_cinch_band_${k + 1}`,
                makeLatheProfile([
                    [0, 0],
                    [L.rRoll + 0.006 * S, 0],
                    [L.rRoll + 0.006 * S, 0.016 * S],
                    [0, 0.016 * S]
                ], 14),
                matStrap
            );
            cinchBand.position.set(0, bandY - 0.008 * S, 0);
            rightGearGroup.add(cinchBand);
        }

        const carabinerPts = [
            [0, 0.045 * S, 0],
            [0.020 * S, 0.036 * S, 0.008 * S],
            [0.022 * S, -0.012 * S, 0.008 * S],
            [0.008 * S, -0.036 * S, 0],
            [-0.012 * S, -0.018 * S, -0.004 * S],
            [-0.010 * S, 0.034 * S, -0.004 * S],
            [0, 0.045 * S, 0]
        ];
        const carabiner = markNamedPart(makeMesh(
            'side_carabiner_clip',
            makeTaperedTube(carabinerPts, 0.0055 * S, 16, 6, { closed: true }),
            matHardware
        ));
        carabiner.position.set(0.010 * S, L.rollH * 0.56, 0.018 * S);
        rightGearGroup.add(ponchoRoll, carabiner);
        packSwayPivot.add(rightGearGroup);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, topRimY + 0.008 * S, bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('top_stack', flapLidOffset, [0, L.lidThick + 0.010 * S, lidD * 0.45], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_back_harness',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.padD * 0.5 + 0.004 * S],
        halfExtents: [L.padW * 0.52, L.padH * 0.52, L.padD * 0.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, bodyCenterY, bodyCenterZ + L.pocketD * 0.25],
        halfExtents: [
            (hasSideGear ? L.bodyW * 0.5 + L.rFlask * 1.6 : L.bodyW * 0.52),
            L.bodyH * 0.54,
            (L.bodyD + L.pocketD) * 0.52
        ],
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