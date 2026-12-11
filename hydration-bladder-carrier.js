// Asset: hydration_bladder_carrier | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical & outdoor wearable hydration bladder carrier with conformed shoulder harness, hinged top access flap, and sliding TPU reservoir.

export const meta = {
    id: 'hydration_bladder_carrier',
    name: 'Hydration Bladder Carrier',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'hydration_reservoir'],
    sceneTags: ['backpack', 'hydration', 'tactical', 'outdoor', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'alpine_cobalt', 'desert_coyote'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packVolume: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasSidePouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Ready', values: { colorway: 'ranger_olive', strapMode: 'worn', packVolume: 1.0, openAmount: 0.0, hasSidePouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Runner', values: { colorway: 'alpine_cobalt', strapMode: 'tucked', packVolume: 0.85, openAmount: 0.0, hasSidePouch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Refill', values: { colorway: 'desert_coyote', strapMode: 'worn', packVolume: 1.25, openAmount: 0.75, hasSidePouch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Trail Beacon', values: { colorway: 'alpine_cobalt', strapMode: 'worn', packVolume: 1.0, openAmount: 0.25, hasSidePouch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stowed Desert Pack', values: { colorway: 'desert_coyote', strapMode: 'tucked', packVolume: 1.15, openAmount: 0.5, hasSidePouch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_trail_pack', 'insulated_field_canteen', 'ranger_compass_pouch', 'modular_chest_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'alpine_cobalt', 'desert_coyote'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packVolume = clamp(options.packVolume, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSidePouch = options.hasSidePouch !== undefined ? Boolean(options.hasSidePouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packVolume, openAmount, hasSidePouch, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { primary: '#3B6647', trim: '#2B332E', boot: '#252A28', hardware: '#B8C4D0', water: '#2DA8E8', accent: '#00E5FF' },
        alpine_cobalt: { primary: '#2F6FD6', trim: '#263244', boot: '#1F2630', hardware: '#D4A24C', water: '#4ECBF5', accent: '#FF9E2C' },
        desert_coyote: { primary: '#A8865E', trim: '#564331', boot: '#3A3128', hardware: '#B8C4D0', water: '#2DA8E8', accent: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const volW = 0.88 + 0.12 * packVolume;
    const volD = 0.82 + 0.18 * packVolume;
    const L = strictLayout({
        S,
        packVolume,
        packW: 0.25 * S * volW,
        packH: 0.44 * S,
        packD: 0.125 * S * volD,
        padThick: 0.022 * S,
        backPadZ: Math.max(0.014 * S, (clr.backClearZ ?? 0.014) * S),
        packTopY: 0.21 * S,
        packBotY: -0.23 * S,
        swayPivotY: 0.16 * S,
        bayH: 0.064 * S,
        flapH: 0.036 * S,
        rHose: 0.011 * S,
        rCap: 0.032 * S,
        rGrommet: 0.012 * S
    });

    const matPrimary = makeMat('mat_cordura_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_webbing_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matBoot = makeMat('mat_rubber_boot', 'cloth_accent', {
        color: pal.boot, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_hardware_buckle', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBladderTpu = makeMat('mat_bladder_tpu', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_water_fill', 'primary_surface', {
        color: pal.water, roughness: 0.12, metalness: 0.12
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: pal.accent, roughness: 0.18, metalness: 0.08,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_hydration_patch', (ctx, w, h) => {
        ctx.fillStyle = '#242A2E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#4ECBF5';
        ctx.beginPath();
        ctx.moveTo(64, 42);
        ctx.bezierCurveTo(96, 98, 96, 134, 64, 144);
        ctx.bezierCurveTo(32, 134, 32, 98, 64, 42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('H2O', 112, 74, 126);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('3.0L', 114, 126, 122);
    }, { width: 256, height: 176, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_cordura_primary) matByName.mat_cordura_primary.color.set(p.primary);
        if (matByName.mat_webbing_trim) matByName.mat_webbing_trim.color.set(p.trim);
        if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.boot);
        if (matByName.mat_hardware_buckle) matByName.mat_hardware_buckle.color.set(p.hardware);
        if (matByName.mat_water_fill) matByName.mat_water_fill.color.set(p.water);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(p.accent);
            setDayEmissive(matByName.mat_beacon_glow, p.accent, 0.18);
            setNightEmissive(matByName.mat_beacon_glow, p.accent, 1.35);
        }
    });

    // ---- Static Back-Mount Pad & Harness Straps (on animGroup, mounting face at z = 0) ----
    const backPadCenterY = (L.packTopY + L.packBotY) * 0.5;
    const backPad = markNamedPart(makeMesh(
        'back_eva_pad',
        makeRoundedBox(L.packW * 0.92, L.packH * 0.92, L.padThick, 0.008 * S, 2, 2.4),
        matTrim
    ));
    backPad.position.set(0, backPadCenterY, L.padThick * 0.5);
    animGroup.add(backPad);

    for (const [idx, ry] of [0.10 * S, -0.02 * S, -0.14 * S].entries()) {
        for (const sgn of [-1, 1]) {
            const rib = makeMesh(
                `eva_air_cushion_${idx}_${sgn < 0 ? 'l' : 'r'}`,
                makeRoundedBox(L.packW * 0.34, 0.072 * S, 0.012 * S, 0.005 * S, 2, 2.3),
                matBoot
            );
            rib.position.set(sgn * L.packW * 0.24, ry, 0.005 * S);
            animGroup.add(rib);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const anchorTop = makeMesh(`harness_anchor_top_${tag}`, makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3), matHardware);
        anchorTop.position.set(sgn * L.packW * 0.32, L.packTopY - 0.032 * S, L.padThick * 0.65);
        const anchorBot = makeMesh(`harness_anchor_bot_${tag}`, makeRoundedBox(0.038 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.3), matHardware);
        anchorBot.position.set(sgn * L.packW * 0.42, L.packBotY + 0.055 * S, L.padThick * 0.65);
        animGroup.add(anchorTop, anchorBot);

        if (strapMode === 'worn') {
            const startPt = [sgn * L.packW * 0.32, L.packTopY - 0.032 * S, L.padThick * 0.55];
            const endPt = [sgn * L.packW * 0.42, L.packBotY + 0.055 * S, L.padThick * 0.55];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.040 * S,
                strapThick: 0.011 * S,
                inBackMountSpace: true
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matTrim)));
        } else {
            const stowedLoop = makeMesh(
                `stowed_strap_loop_${tag}`,
                makeTaperedTube([
                    [sgn * L.packW * 0.32, L.packTopY - 0.032 * S, L.padThick * 0.65],
                    [sgn * L.packW * 0.36, backPadCenterY + 0.04 * S, L.padThick * 0.35],
                    [sgn * L.packW * 0.42, L.packBotY + 0.055 * S, L.padThick * 0.65]
                ], 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] }),
                matTrim
            );
            animGroup.add(stowedLoop);
        }
    }

    // ---- Main Pack Sway Pivot (Strict -4 deg cap prevents WEARABLE_BACK_CLIP) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.backPadZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const localBodyCenterY = backPadCenterY - L.swayPivotY;
    const localBodyCenterZ = L.packD * 0.5 + 0.004 * S;
    const bodyCoreH = L.packH - L.bayH * 0.85;

    const packShell = markNamedPart(makeMesh(
        'pack_main_shell',
        makeRoundedBox(L.packW, bodyCoreH, L.packD, 0.022 * S, { segments: 3, smoothness: 2.35, taper: 0.94 }),
        matPrimary
    ));
    packShell.position.set(0, localBodyCenterY - L.bayH * 0.32, localBodyCenterZ);
    packSwayPivot.add(packShell);

    const topBayY = localBodyCenterY + bodyCoreH * 0.5 - L.bayH * 0.16;
    const reservoirBay = markNamedPart(makeMesh(
        'reservoir_bay_collar',
        makeRecessedPanel(L.packW * 0.90, L.bayH, L.packD * 0.88, 0.015 * S, L.bayH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matTrim
    ));
    reservoirBay.position.set(0, topBayY, localBodyCenterZ);
    packSwayPivot.add(reservoirBay);

    // Lower abrasion-resistant boot & brass drainage grommet
    const bootH = 0.072 * S;
    const bootMesh = markNamedPart(makeMesh(
        'pack_lower_boot',
        makeRoundedBox(L.packW + 0.012 * S, bootH, L.packD + 0.012 * S, 0.018 * S, 2, 2.3),
        matBoot
    ));
    bootMesh.position.set(0, localBodyCenterY - L.packH * 0.5 + bootH * 0.42, localBodyCenterZ);
    packSwayPivot.add(bootMesh);

    const grommetMesh = makeMesh(
        'drain_grommet',
        makeLatheProfile([
            [0, -0.006 * S], [L.rGrommet, -0.006 * S], [L.rGrommet * 1.15, 0],
            [L.rGrommet * 0.75, 0.005 * S], [0, 0.005 * S]
        ], 12),
        matHardware
    );
    grommetMesh.position.set(0, localBodyCenterY - L.packH * 0.5 - 0.004 * S, localBodyCenterZ);
    packSwayPivot.add(grommetMesh);

    // Lower-front admin cargo pocket + MOLLE webbing + shock-cord bungee + hi-vis beacon strip
    const pocketW = L.packW * 0.84;
    const pocketH = L.packH * 0.44;
    const pocketD = 0.046 * S;
    const pocketY = localBodyCenterY - L.packH * 0.16;
    const pocketZ = localBodyCenterZ + L.packD * 0.5 + pocketD * 0.36;

    const frontPocket = markNamedPart(makeMesh(
        'front_cargo_pocket',
        makeRoundedBox(pocketW, pocketH, pocketD, 0.014 * S, 2, 2.4),
        matPrimary
    ));
    frontPocket.position.set(0, pocketY, pocketZ);
    packSwayPivot.add(frontPocket);

    const zipTrack = makeMesh(
        'front_pocket_zipper',
        makeTaperedTube([
            [-pocketW * 0.44, pocketY + pocketH * 0.28, pocketZ + pocketD * 0.44],
            [0, pocketY + pocketH * 0.36, pocketZ + pocketD * 0.48],
            [pocketW * 0.44, pocketY + pocketH * 0.28, pocketZ + pocketD * 0.44]
        ], 0.0055 * S, 10, 6),
        matBoot
    );
    const zipPull = makeMesh('front_zipper_pull', makeRoundedBox(0.012 * S, 0.028 * S, 0.010 * S, 0.004 * S, 2, 2.2), matHardware);
    zipPull.position.set(pocketW * 0.30, pocketY + pocketH * 0.24, pocketZ + pocketD * 0.52);
    packSwayPivot.add(zipTrack, zipPull);

    for (const [mIdx, myOff] of [-0.048 * S, -0.008 * S, 0.032 * S].entries()) {
        const molle = makeMesh(
            `molle_webbing_${mIdx + 1}`,
            makeRoundedBox(pocketW * 0.88, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.1),
            matTrim
        );
        molle.position.set(0, pocketY + myOff, pocketZ + pocketD * 0.5 + 0.005 * S);
        packSwayPivot.add(molle);
    }

    const bungeeZ = pocketZ + pocketD * 0.5 + 0.014 * S;
    const bungeeCord = makeMesh(
        'shock_cord_bungee',
        makeTaperedTube([
            [-pocketW * 0.36, pocketY + 0.036 * S, bungeeZ],
            [pocketW * 0.36, pocketY - 0.008 * S, bungeeZ + 0.004 * S],
            [-pocketW * 0.36, pocketY - 0.048 * S, bungeeZ],
            [0, pocketY - 0.072 * S, bungeeZ + 0.005 * S]
        ], 0.0042 * S, 14, 6),
        matHardware
    );
    const cordLock = makeMesh('bungee_cord_lock', makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.2), matBoot);
    cordLock.position.set(0, pocketY - 0.072 * S, bungeeZ + 0.006 * S);
    packSwayPivot.add(bungeeCord, cordLock);

    const hiVisStrip = markNamedPart(makeMesh(
        'hi_vis_reflective_strip',
        makeRoundedBox(pocketW * 0.62, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.1),
        matBeacon,
        false
    ));
    hiVisStrip.position.set(0, pocketY - pocketH * 0.40, pocketZ + pocketD * 0.5 + 0.005 * S);
    packSwayPivot.add(hiVisStrip);

    // Side compression straps & buckles
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const compStrap = makeMesh(
            `side_compression_strap_${tag}`,
            makeRoundedBox(0.014 * S, 0.024 * S, L.packD * 0.78, 0.004 * S, 2, 2.2),
            matTrim
        );
        compStrap.position.set(sgn * (L.packW * 0.5 + 0.004 * S), localBodyCenterY + 0.04 * S, localBodyCenterZ);
        const compBuckle = makeMesh(
            `side_compression_buckle_${tag}`,
            makeRoundedBox(0.018 * S, 0.032 * S, 0.028 * S, 0.005 * S, 2, 2.3),
            matHardware
        );
        compBuckle.position.set(sgn * (L.packW * 0.5 + 0.008 * S), localBodyCenterY + 0.04 * S, localBodyCenterZ + L.packD * 0.16);
        packSwayPivot.add(compStrap, compBuckle);
    }

    // ---- Insulated Hydration Drink Hose & 90-Degree Bite Valve (+X Flank) ----
    const hoseExitX = L.packW * 0.44;
    const hoseExitY = topBayY - 0.012 * S;
    const hoseExitZ = localBodyCenterZ + 0.010 * S;

    const hoseGrommet = makeMesh(
        'hose_exit_port',
        makeLatheProfile([
            [0, -0.008 * S], [0.018 * S, -0.008 * S], [0.018 * S, 0.010 * S], [0, 0.010 * S]
        ], 10),
        matBoot
    );
    hoseGrommet.rotation.z = -Math.PI * 0.5;
    hoseGrommet.position.set(hoseExitX + 0.008 * S, hoseExitY, hoseExitZ);
    packSwayPivot.add(hoseGrommet);

    const hosePts = [
        [hoseExitX, hoseExitY, hoseExitZ],
        [hoseExitX + 0.048 * S, hoseExitY + 0.012 * S, hoseExitZ + 0.012 * S],
        [hoseExitX + 0.056 * S, localBodyCenterY + 0.02 * S, hoseExitZ + 0.028 * S],
        [hoseExitX + 0.042 * S, localBodyCenterY - 0.10 * S, hoseExitZ + 0.036 * S],
        [hoseExitX + 0.026 * S, localBodyCenterY - 0.16 * S, hoseExitZ + 0.052 * S]
    ];
    const drinkHose = markNamedPart(makeMesh(
        'insulated_drink_hose',
        makeTaperedTube(hosePts, L.rHose, 18, 8, { profile: 'round' }),
        matBoot
    ));
    packSwayPivot.add(drinkHose);

    const hoseClip = makeMesh('hose_retention_clip', makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.2), matHardware);
    hoseClip.position.set(hoseExitX + 0.042 * S, localBodyCenterY - 0.05 * S, hoseExitZ + 0.026 * S);
    packSwayPivot.add(hoseClip);

    const valveEnd = hosePts[hosePts.length - 1];
    const biteValveBody = markNamedPart(makeMesh(
        'bite_valve_elbow',
        makeRoundedBox(0.024 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3),
        matTrim
    ));
    biteValveBody.position.set(valveEnd[0], valveEnd[1] - 0.014 * S, valveEnd[2] + 0.006 * S);
    const biteValveTip = makeMesh(
        'bite_valve_mouthpiece',
        makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.010 * S, 0.018 * S], [0.007 * S, 0.026 * S], [0, 0.026 * S]
        ], 10),
        matWater
    );
    biteValveTip.rotation.x = Math.PI * 0.5;
    biteValveTip.position.set(valveEnd[0], valveEnd[1] - 0.018 * S, valveEnd[2] + 0.018 * S);
    packSwayPivot.add(biteValveBody, biteValveTip);

    // ---- Asymmetric MOLLE Side Pouch + Carabiner + Chemical Lightstick (-X Flank) ----
    if (hasSidePouch) {
        const spW = 0.068 * S;
        const spH = 0.145 * S;
        const spD = 0.072 * S;
        const spX = -(L.packW * 0.5 + spW * 0.42);
        const spY = localBodyCenterY - 0.06 * S;
        const spZ = localBodyCenterZ + 0.004 * S;

        const sidePouch = markNamedPart(makeMesh(
            'side_molle_pouch',
            makeRoundedBox(spW, spH, spD, 0.012 * S, 2, 2.35),
            matTrim
        ));
        sidePouch.position.set(spX, spY, spZ);

        const sidePouchFlap = makeMesh(
            'side_pouch_flap',
            makeRoundedBox(spW + 0.008 * S, 0.034 * S, spD + 0.008 * S, 0.008 * S, 2, 2.3),
            matPrimary
        );
        sidePouchFlap.position.set(spX, spY + spH * 0.46, spZ);

        const sidePouchClasp = makeMesh(
            'side_pouch_clasp',
            makeRoundedBox(0.012 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.2),
            matHardware
        );
        sidePouchClasp.position.set(spX - spW * 0.5 - 0.003 * S, spY + spH * 0.22, spZ);

        const carabinerLoop = makeMesh(
            'tactical_carabiner',
            makeTaperedTube([
                [-L.packW * 0.46, localBodyCenterY + 0.075 * S, localBodyCenterZ + 0.018 * S],
                [-L.packW * 0.54, localBodyCenterY + 0.055 * S, localBodyCenterZ + 0.028 * S],
                [-L.packW * 0.52, localBodyCenterY + 0.022 * S, localBodyCenterZ + 0.024 * S],
                [-L.packW * 0.45, localBodyCenterY + 0.038 * S, localBodyCenterZ + 0.016 * S]
            ], 0.005 * S, 12, 6, { closed: true }),
            matHardware
        );

        const chemLight = markNamedPart(makeMesh(
            'chem_lightstick',
            makeLatheProfile([
                [0, -0.048 * S], [0.0075 * S, -0.048 * S], [0.0085 * S, 0.038 * S], [0.005 * S, 0.048 * S], [0, 0.048 * S]
            ], 10),
            matBeacon,
            false
        ));
        chemLight.position.set(spX - 0.004 * S, spY + spH * 0.04, spZ + spD * 0.5 + 0.009 * S);
        chemLight.rotation.z = 0.08;

        packSwayPivot.add(sidePouch, sidePouchFlap, sidePouchClasp, carabinerLoop, chemLight);
    }

    // ---- Sliding Internal TPU Hydration Bladder (prismatic_slide inside top bay) ----
    const bladderSlidePivot = markNamedPart(mountPivotAtLocal('bladder_slide_pivot', packSwayPivot, [0, topBayY - 0.024 * S, localBodyCenterZ], {
        role: 'bladder_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, 0.095 * S] },
        defaultOpenRatio: openAmount * 0.65
    }));
    const bladderSlideOffset = makeOffsetGroup(bladderSlidePivot, 'bladder_slide_offset', {
        pos: [0, openAmount * 0.058 * S, 0]
    });

    const blW = L.packW * 0.68;
    const blH = 0.105 * S;
    const blD = L.packD * 0.56;
    const bladderShell = markNamedPart(makeMesh(
        'hydration_bladder_tpu',
        makeRoundedBox(blW, blH, blD, 0.016 * S, 2, 2.4),
        matBladderTpu,
        false
    ));
    bladderShell.position.set(0, -0.018 * S, 0);

    const waterCore = makeMesh(
        'hydration_water_core',
        makeRoundedBox(blW * 0.86, blH * 0.74, blD * 0.78, 0.012 * S, 2, 2.3),
        matWater
    );
    waterCore.position.set(0, -0.026 * S, 0);

    const fillCap = markNamedPart(makeMesh(
        'bladder_fill_cap',
        makeLatheProfile([
            [0, -0.008 * S], [L.rCap * 0.85, -0.008 * S], [L.rCap, 0.004 * S],
            [L.rCap, 0.022 * S], [L.rCap * 0.88, 0.026 * S], [0, 0.026 * S]
        ], 14),
        matHardware
    ));
    fillCap.position.set(0, blH * 0.34, 0.004 * S);
    bladderSlideOffset.add(waterCore, bladderShell, fillCap);

    // ---- Hinged Top Access Flap Lid (flap_lid_pivot at upper-rear rim, -X opens upward) ----
    const flapHingeY = topBayY + L.bayH * 0.5 + 0.004 * S;
    const flapHingeZ = localBodyCenterZ - L.packD * 0.44;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.56), 0, 0]
    });

    const flapCapD = L.packD * 0.96;
    const flapCap = markNamedPart(makeMesh(
        'flap_lid_cap',
        makeRoundedBox(L.packW + 0.012 * S, L.flapH, flapCapD, 0.014 * S, 2, 2.4),
        matPrimary
    ));
    flapCap.position.set(0, L.flapH * 0.45, flapCapD * 0.48);

    const flapFrontLip = markNamedPart(makeMesh(
        'flap_front_visor',
        makeRoundedBox(L.packW + 0.008 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.35),
        matPrimary
    ));
    flapFrontLip.position.set(0, -0.022 * S, flapCapD * 0.94);

    const grabHandle = markNamedPart(makeMesh(
        'top_drag_handle',
        makeTaperedTube([
            [-0.056 * S, L.flapH * 0.88, flapCapD * 0.42],
            [-0.036 * S, L.flapH + 0.034 * S, flapCapD * 0.44],
            [0.036 * S, L.flapH + 0.034 * S, flapCapD * 0.44],
            [0.056 * S, L.flapH * 0.88, flapCapD * 0.42]
        ], 0.010 * S, 12, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] }),
        matTrim
    ));

    flapLidOffset.add(flapCap, flapFrontLip, grabHandle);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const latch = makeMesh(
            `flap_buckle_${tag}`,
            makeRoundedBox(0.024 * S, 0.038 * S, 0.016 * S, 0.005 * S, 2, 2.2),
            matHardware
        );
        latch.position.set(sgn * L.packW * 0.34, -0.056 * S, flapCapD * 0.96 + 0.006 * S);
        flapLidOffset.add(latch);
    }

    mountSurfaceDecal('hydration_morale_patch', flapFrontLip, matPatchDecal, [L.packW * 0.48, 0.056 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: flapLidOffset
    });

    // ---- Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOffset, [0, L.flapH + 0.012 * S, flapCapD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('slot_1', packSwayPivot, [0, pocketY, pocketZ + pocketD * 0.5 + 0.016 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_back_pad',
        type: 'box',
        parentNode: animGroup,
        center: [0, backPadCenterY, L.padThick * 0.5],
        halfExtents: [L.packW * 0.48, L.packH * 0.46, L.padThick * 0.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, localBodyCenterY, localBodyCenterZ + 0.012 * S],
        halfExtents: [L.packW * 0.56, L.packH * 0.50, (L.packD + pocketD) * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_flap_lid',
        type: 'box',
        parentNode: flapLidOffset,
        center: [0, L.flapH * 0.3, flapCapD * 0.5],
        halfExtents: [L.packW * 0.52, L.flapH * 0.8, flapCapD * 0.52],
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