// Asset: rocket_parachute_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Back-mounted twin-booster rocket jetpack with hinged drogue parachute bay & torso-conformed harness.
// Rig: hinge_mechanism | Pivot: attach-point (locked, -Z back mount, +Z outer face)

export const meta = {
    id: 'rocket_parachute_pack',
    name: 'Rocket Parachute Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'hinged_chute_hatch', 'thruster_boost'],
    sceneTags: ['backpack', 'jetpack', 'parachute', 'rocket', 'wearable', 'scifi', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_rescue', options: ['orbital_rescue', 'stealth_drop', 'vintage_astro'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasBoosterFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Rescue Stowed',
            values: { colorway: 'orbital_rescue', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.0, hasBoosterFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Drop Compact',
            values: { colorway: 'stealth_drop', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasBoosterFins: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Astro Deploying',
            values: { colorway: 'vintage_astro', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.5, hasBoosterFins: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Drop Chute Open',
            values: { colorway: 'orbital_rescue', strapMode: 'worn', pauldronsTier: 2, openAmount: 1.0, hasBoosterFins: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tucked Tactical Vent',
            values: { colorway: 'stealth_drop', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.75, hasBoosterFins: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_drop_helmet', 'tactical_flight_goggles', 'signal_flare_pistol', 'landing_beacon_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_rescue', 'stealth_drop', 'vintage_astro'], 'orbital_rescue');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasBoosterFins = options.hasBoosterFins !== undefined ? Boolean(options.hasBoosterFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasBoosterFins, nightMode, scale: S });

    const PALETTES = {
        orbital_rescue: {
            shell: '#D9483B',
            chute: '#EEF5FB',
            drogue: '#FF9E2C',
            leather: '#4B3628',
            metalDark: '#3A414A',
            metalBright: '#D4A24C',
            core: '#00E5FF',
            badgeBg: '#2E333B',
            badgeAccent: '#FF9E2C'
        },
        stealth_drop: {
            shell: '#3B4554',
            chute: '#3B8C5A',
            drogue: '#E2C285',
            leather: '#2C2F36',
            metalDark: '#2A3038',
            metalBright: '#B8C4D0',
            core: '#FF9E2C',
            badgeBg: '#22272E',
            badgeAccent: '#56A846'
        },
        vintage_astro: {
            shell: '#2F6FD6',
            chute: '#FFF6E5',
            drogue: '#C93B4B',
            leather: '#5A3A22',
            metalDark: '#444C58',
            metalBright: '#D4A24C',
            core: '#FF9E2C',
            badgeBg: '#1E3A6E',
            badgeAccent: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_rescue;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const backClearZ = Math.max(0.022, Number(clr.backClearZ) || 0.026) * S;
    const torsoHalfW = (Number(clr.torsoHalfW) || 0.185) * S;
    const shoulderBridgeY = (Number(clr.shoulderBridgeY) || 0.19) * S;

    const plateW = 0.28 * S;
    const plateH = 0.36 * S;
    const plateD = 0.036 * S;
    const chuteW = 0.23 * S;
    const chuteH = 0.31 * S;
    const chuteD = 0.145 * S;
    const chuteCenterZ = plateD * 0.5 + chuteD * 0.5 + 0.008 * S;
    const chuteTopY = chuteH * 0.5 - 0.015 * S;
    const chuteRearZ = chuteCenterZ - chuteD * 0.5 + 0.012 * S;
    const lidH = 0.044 * S;

    const rTank = 0.068 * S;
    const tankH = 0.35 * S;
    const tankOffsetX = chuteW * 0.5 + rTank * 0.92;
    const tankOffsetY = -0.02 * S;
    const tankOffsetZ = chuteCenterZ - 0.012 * S;
    const nozzleH = 0.095 * S;
    const rNozzleTop = 0.034 * S;
    const rNozzleBot = 0.056 * S;
    const rCore = 0.044 * S;
    const rGauge = 0.034 * S;
    const rCo2 = 0.026 * S;

    const L = strictLayout({
        S,
        backClearZ,
        torsoHalfW,
        shoulderBridgeY,
        plateW,
        plateH,
        plateD,
        packPivotY: 0.05 * S,
        chuteW,
        chuteH,
        chuteD,
        chuteCenterZ,
        chuteTopY,
        chuteRearZ,
        lidH,
        rTank,
        tankH,
        tankOffsetX,
        tankOffsetY,
        tankOffsetZ,
        nozzleH,
        rNozzleTop,
        rNozzleBot,
        rCore,
        rGauge,
        rCo2
    });

    // 5-tier PBR roughness ladder (opaque spread 0.84 -> 0.24 = 0.60)
    const matShell = makeMat('mat_rocket_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matChute = makeMat('mat_chute_canvas', 'cloth_accent', {
        color: pal.chute, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDrogue = makeMat('mat_drogue_nylon', 'cloth_accent', {
        color: pal.drogue, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_harness_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetalDark = makeMat('mat_metal_dark', 'metal_hardware', {
        color: pal.metalDark, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matMetalBright = makeMat('mat_metal_bright', 'metal_hardware', {
        color: pal.metalBright, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_thruster_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGaugeGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });

    // Procedural Canvas Decals (Mission Patch & Circular Altimeter Dial)
    const matPatchDecal = makeCanvasDecal('mat_chute_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 36);
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = pal.badgeAccent;
        ctx.stroke();

        // Hazard chevrons at bottom
        ctx.fillStyle = pal.badgeAccent;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            const x0 = 40 + i * 74;
            ctx.moveTo(x0, h - 54);
            ctx.lineTo(x0 + 38, h - 54);
            ctx.lineTo(x0 + 20, h - 98);
            ctx.lineTo(x0 - 18, h - 98);
            ctx.closePath();
            ctx.fill();
        }

        // Stylized parachute canopy emblem
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, 92, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.badgeAccent;
        ctx.lineWidth = 8;
        for (const ox of [-68, -22, 22, 68]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + ox, h * 0.42);
            ctx.lineTo(w * 0.5, h * 0.65);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CHUTE-01', w * 0.5, h * 0.78, w - 72);
    }, {
        size: 512, roughness: 0.55, metalness: 0.05, transparent: true, alphaTest: 0.25
    });

    const matAltimeterDecal = makeCanvasDecal('mat_altimeter_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
            ctx.stroke();
        }
        // Safe drop arc
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.60, -Math.PI * 0.8, -Math.PI * 0.15);
        ctx.stroke();
        // Needle
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALT', cx, cy + r * 0.48, r * 1.1);
    }, {
        size: 256, roughness: 0.35, metalness: 0.05, clipCircle: true,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_rescue;
        if (matByName.mat_rocket_shell) matByName.mat_rocket_shell.color.set(p.shell);
        if (matByName.mat_chute_canvas) matByName.mat_chute_canvas.color.set(p.chute);
        if (matByName.mat_drogue_nylon) matByName.mat_drogue_nylon.color.set(p.drogue);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_metal_dark) matByName.mat_metal_dark.color.set(p.metalDark);
        if (matByName.mat_metal_bright) matByName.mat_metal_bright.color.set(p.metalBright);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(p.core);
            setDayEmissive(matByName.mat_thruster_core, p.core, 0.32);
            setNightEmissive(matByName.mat_thruster_core, p.core, 1.55);
        }
        if (matByName.mat_altimeter_dial_decal) {
            setDayEmissive(matByName.mat_altimeter_dial_decal, p.core, 0.08);
            setNightEmissive(matByName.mat_altimeter_dial_decal, p.core, 0.65);
        }
    });

    // ---- 1. Back-Mount Harness Cradle & Straps (on animGroup) ----
    const mountCradle = makeMesh(
        'harness_mount_cradle',
        makeRoundedBox(L.plateW * 0.88, L.plateH * 0.84, L.plateD * 0.85, 0.012 * S, 2, 2.4),
        matMetalDark
    );
    mountCradle.position.set(0, 0, L.backClearZ * 0.65);
    animGroup.add(markNamedPart(mountCradle));

    const lumbarPad = makeMesh(
        'harness_lumbar_pad',
        makeRoundedBox(L.plateW * 0.78, L.plateH * 0.30, 0.024 * S, 0.010 * S, 2, 2.5),
        matLeather
    );
    lumbarPad.position.set(0, -L.plateH * 0.24, L.backClearZ * 0.28);
    animGroup.add(lumbarPad);

    const upperPad = makeMesh(
        'harness_scapula_pad',
        makeRoundedBox(L.plateW * 0.80, L.plateH * 0.26, 0.024 * S, 0.010 * S, 2, 2.5),
        matLeather
    );
    upperPad.position.set(0, L.plateH * 0.22, L.backClearZ * 0.28);
    animGroup.add(upperPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const dRingAnchor = makeMesh(
            `harness_clasp_${tag}`,
            makeRoundedBox(0.036 * S, 0.044 * S, 0.030 * S, 0.009 * S, 2, 2.4),
            matMetalBright
        );
        dRingAnchor.position.set(sgn * L.plateW * 0.36, L.plateH * 0.32, L.backClearZ * 0.92);
        animGroup.add(dRingAnchor);

        const lowerAnchor = makeMesh(
            `harness_hip_clasp_${tag}`,
            makeRoundedBox(0.034 * S, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matMetalBright
        );
        lowerAnchor.position.set(sgn * L.plateW * 0.38, -L.plateH * 0.34, L.backClearZ * 0.86);
        animGroup.add(lowerAnchor);

        if (strapMode === 'worn') {
            const startPt = [sgn * L.plateW * 0.36, L.plateH * 0.32, L.backClearZ * 0.55];
            const endPt = [sgn * L.plateW * 0.38, -L.plateH * 0.34, L.backClearZ * 0.55];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true
            });
            const strapMesh = makeMesh(`shoulder_strap_${tag}`, strapGeo, matLeather);
            strapMesh.position.set(startPt[0], startPt[1], startPt[2]);
            animGroup.add(markNamedPart(strapMesh));
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${tag}`,
                makeTaperedTube([
                    [sgn * L.plateW * 0.36, L.plateH * 0.30, L.backClearZ * 0.55],
                    [sgn * L.plateW * 0.42, 0, L.backClearZ * 0.35],
                    [sgn * L.plateW * 0.38, -L.plateH * 0.32, L.backClearZ * 0.55]
                ], [0.016 * S, 0.016 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.45 }),
                matLeather
            );
            animGroup.add(tuckedLoop);
        }
    }

    // ---- 2. Main Articulated Pack Body (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packPivotY, L.backClearZ], {
        role: 'backpack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const backFrame = makeMesh(
        'pack_back_frame',
        makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, 2.4),
        matMetalDark
    );
    backFrame.position.set(0, -L.packPivotY, L.plateD * 0.5);
    packSwayPivot.add(markNamedPart(backFrame));

    // Central Parachute Container Body + Recessed Upper Bay
    const chuteHousing = makeMesh(
        'parachute_container_body',
        makeRoundedBox(L.chuteW, L.chuteH, L.chuteD, 0.022 * S, 2, 2.5, { taper: 0.94, taperAnchor: 'bottom' }),
        matChute
    );
    chuteHousing.position.set(0, -L.packPivotY + 0.015 * S, L.chuteCenterZ);
    packSwayPivot.add(markNamedPart(chuteHousing));

    const chuteBayRecess = makeMesh(
        'parachute_bay_recess',
        makeRecessedPanel(L.chuteW * 0.84, 0.048 * S, L.chuteD * 0.82, 0.016 * S, 0.036 * S, 0.005 * S, { upAxis: '+y' }),
        matMetalDark
    );
    chuteBayRecess.position.set(0, L.chuteTopY - L.packPivotY + 0.008 * S, L.chuteCenterZ);
    packSwayPivot.add(chuteBayRecess);

    // Front protective armor skid & mission patch plate on +Z outer face
    const frontArmorPlate = makeMesh(
        'chute_front_plate',
        makeRoundedBox(L.chuteW * 0.84, L.chuteH * 0.56, 0.020 * S, 0.008 * S, 2, 2.4),
        matShell
    );
    frontArmorPlate.position.set(0, -L.packPivotY + 0.055 * S, L.chuteCenterZ + L.chuteD * 0.5 + 0.004 * S);
    packSwayPivot.add(frontArmorPlate);

    mountSurfaceDecal('chute_mission_patch', frontArmorPlate, matPatchDecal, [L.chuteW * 0.68, L.chuteH * 0.44], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Horizontal retention webbing bands around chute container
    for (const [i, by] of [-0.075 * S, 0.095 * S].entries()) {
        const band = makeMesh(
            `chute_strap_band_${i + 1}`,
            makeRoundedBox(L.chuteW + 0.018 * S, 0.028 * S, L.chuteD + 0.016 * S, 0.008 * S, 2, 2.3),
            matLeather
        );
        band.position.set(0, -L.packPivotY + by, L.chuteCenterZ);
        packSwayPivot.add(band);
    }

    // ---- 3. Spring-Loaded Pop-Out Drogue Parachute (drogue_slide_pivot) ----
    const drogueSlidePivot = markNamedPart(mountPivotAtLocal(
        'pouch_slide_pivot',
        packSwayPivot,
        [0, L.chuteTopY - L.packPivotY - 0.008 * S, L.chuteCenterZ],
        {
            role: 'drogue_chute_slide',
            kind: 'prismatic_slide',
            axes: ['y'],
            limitsMeters: { y: [0, 0.14 * S] },
            defaultOpenRatio: openAmount
        }
    ));
    const drogueOffset = makeOffsetGroup(drogueSlidePivot, 'drogue_slide_offset', { pos: [0, openAmount * 0.12 * S, 0] });

    const drogueSpringBase = makeMesh(
        'drogue_spring_plunger',
        makeLatheProfile([
            [0, -0.028 * S],
            [0.044 * S, -0.028 * S],
            [0.044 * S, -0.010 * S],
            [0.032 * S, -0.004 * S],
            [0.048 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 14),
        matMetalBright
    );
    drogueOffset.add(drogueSpringBase);

    const drogueCanopyPack = makeMesh(
        'drogue_chute_bundle',
        makeSmoothBlob(0.056 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.96, seed: 42 }),
        matDrogue
    );
    drogueCanopyPack.position.set(0, 0.034 * S, 0);
    drogueOffset.add(markNamedPart(drogueCanopyPack));

    const drogueCapButton = makeMesh(
        'drogue_pilot_cap',
        makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.032 * S, 0.016 * S],
            [0.014 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 12),
        matShell
    );
    drogueCapButton.position.set(0, 0.068 * S, 0);
    drogueOffset.add(drogueCapButton);

    // ---- 4. Hinged Parachute Hatch Lid (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal(
        'flap_lid_pivot',
        packSwayPivot,
        [0, L.chuteTopY - L.packPivotY + 0.028 * S, L.chuteRearZ],
        {
            role: 'chute_hatch_lid',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-90, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const lidHalfD = L.chuteD * 0.5;
    const lidMain = makeMesh(
        'chute_hatch_lid',
        makeRoundedBox(L.chuteW * 1.02, L.lidH, L.chuteD * 1.04, 0.014 * S, 2, 2.5, { taper: 0.92, taperAnchor: 'bottom' }),
        matShell
    );
    lidMain.position.set(0, L.lidH * 0.45, lidHalfD - 0.010 * S);
    flapLidOffset.add(markNamedPart(lidMain));

    const lidHingeBar = makeMesh(
        'chute_hatch_hinge_knuckle',
        makeRoundedBox(L.chuteW * 0.72, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matMetalBright
    );
    lidHingeBar.position.set(0, 0.004 * S, 0.002 * S);
    flapLidOffset.add(lidHingeBar);

    const lidLatchClasp = makeMesh(
        'chute_hatch_front_latch',
        makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, 2.4),
        matMetalBright
    );
    lidLatchClasp.position.set(0, 0.006 * S, L.chuteD - 0.008 * S);
    flapLidOffset.add(lidLatchClasp);

    const lidVentHandle = makeMesh(
        'chute_hatch_grab_rail',
        makeTaperedTube([
            [-0.055 * S, L.lidH * 0.85, lidHalfD - 0.010 * S],
            [-0.048 * S, L.lidH * 1.38, lidHalfD - 0.010 * S],
            [0.048 * S, L.lidH * 1.38, lidHalfD - 0.010 * S],
            [0.055 * S, L.lidH * 0.85, lidHalfD - 0.010 * S]
        ], 0.008 * S, 12, 8),
        matMetalDark
    );
    flapLidOffset.add(lidVentHandle);

    // ---- 5. Central Thruster Regulator Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        packSwayPivot,
        [0, -L.packPivotY - L.chuteH * 0.30, L.chuteCenterZ + L.chuteD * 0.5 + 0.014 * S],
        {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }
    ));

    const coreBezel = makeMesh(
        'thruster_core_bezel',
        makeLatheProfile([
            [0, -0.016 * S],
            [L.rCore * 1.18, -0.016 * S],
            [L.rCore * 1.24, 0.004 * S],
            [L.rCore * 1.04, 0.018 * S],
            [0, 0.018 * S]
        ], 16),
        matMetalDark
    );
    coreBezel.rotation.x = Math.PI * 0.5;
    packSwayPivot.add(coreBezel);
    coreBezel.position.copy(corePivot.position);

    const coreRing = makeMesh(
        'thruster_core_glow',
        makeLatheProfile([
            [0, -0.004 * S],
            [L.rCore * 0.82, -0.004 * S],
            [L.rCore * 0.88, 0.014 * S],
            [L.rCore * 0.48, 0.022 * S],
            [0, 0.022 * S]
        ], 14),
        matCore,
        false
    );
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(markNamedPart(coreRing));

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const vane = makeMesh(
            `thruster_core_vane_${i + 1}`,
            makeRoundedBox(0.014 * S, L.rCore * 0.95, 0.012 * S, 0.003 * S, 1, 2.2),
            matMetalBright
        );
        vane.position.set(Math.cos(ang) * L.rCore * 0.45, Math.sin(ang) * L.rCore * 0.45, 0.016 * S);
        vane.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(vane);
    }

    // ---- 6. Twin Lateral Rocket Boosters & Vectoring Nozzles (Left = -X, Right = +X) ----
    const tankProfile = [
        [0, -L.tankH * 0.5],
        [L.rTank * 0.72, -L.tankH * 0.5],
        [L.rTank * 0.98, -L.tankH * 0.40],
        [L.rTank, L.tankH * 0.28],
        [L.rTank * 0.86, L.tankH * 0.42],
        [L.rTank * 0.46, L.tankH * 0.52],
        [0, L.tankH * 0.56]
    ];
    const nozzleProfile = [
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleTop * 0.84, -L.nozzleH * 0.28],
        [L.rNozzleBot * 0.88, -L.nozzleH * 0.72],
        [L.rNozzleBot, -L.nozzleH],
        [L.rNozzleBot * 0.80, -L.nozzleH],
        [L.rNozzleTop * 0.55, -L.nozzleH * 0.25],
        [0, -L.nozzleH * 0.22]
    ];

    const finShape = [
        [0, 0.05 * S],
        [0.088 * S, -0.055 * S],
        [0.092 * S, -0.105 * S],
        [0.018 * S, -0.095 * S],
        [0, -0.070 * S]
    ];

    const nozzlePivots = {};
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const tx = sgn * L.tankOffsetX;
        const ty = L.tankOffsetY - L.packPivotY;
        const tz = L.tankOffsetZ;

        const boosterMesh = makeMesh(`rocket_booster_${tag}`, makeLatheProfile(tankProfile, 18), matShell);
        boosterMesh.position.set(tx, ty, tz);
        packSwayPivot.add(markNamedPart(boosterMesh));

        const noseTip = makeMesh(
            `rocket_nose_cap_${tag}`,
            makeLatheProfile([
                [0, 0],
                [L.rTank * 0.52, 0],
                [L.rTank * 0.30, 0.022 * S],
                [0, 0.030 * S]
            ], 14),
            matMetalBright
        );
        noseTip.position.set(tx, ty + L.tankH * 0.50, tz);
        packSwayPivot.add(noseTip);

        // Twin structural collar clamps & bridges embedding into pack
        for (const [ci, cy] of [ty + L.tankH * 0.22, ty - L.tankH * 0.24].entries()) {
            const clampCollar = makeMesh(
                `booster_clamp_${tag}_${ci + 1}`,
                makeLatheProfile([
                    [0, -0.018 * S],
                    [L.rTank * 1.12, -0.018 * S],
                    [L.rTank * 1.15, 0],
                    [L.rTank * 1.12, 0.018 * S],
                    [0, 0.018 * S]
                ], 16),
                matMetalDark
            );
            clampCollar.position.set(tx, cy, tz);
            packSwayPivot.add(clampCollar);

            makeStrutBetween(
                `booster_mount_strut_${tag}_${ci + 1}`,
                [sgn * (L.chuteW * 0.36), cy, tz],
                [tx, cy, tz],
                [0.018 * S, 0.018 * S],
                matMetalDark,
                { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
            );
        }

        // Curved fuel feed manifold pipe from booster top to central regulator
        const manifoldPipe = makeMesh(
            `fuel_manifold_${tag}`,
            makeTaperedTube([
                [tx - sgn * L.rTank * 0.35, ty + L.tankH * 0.36, tz + 0.01 * S],
                [sgn * (L.chuteW * 0.56), ty + L.tankH * 0.24, tz + 0.045 * S],
                [sgn * (L.chuteW * 0.28), ty - 0.04 * S, L.chuteCenterZ + L.chuteD * 0.42]
            ], [0.013 * S, 0.012 * S, 0.013 * S], 12, 8),
            matMetalBright
        );
        packSwayPivot.add(manifoldPipe);

        // Optional swept booster stabilizer fins
        if (hasBoosterFins) {
            const finGeo = makeBeveledExtrude(finShape, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
            const finMesh = makeMesh(`booster_fin_${tag}`, finGeo, matMetalDark);
            finMesh.position.set(tx + sgn * (L.rTank * 0.85), ty - L.tankH * 0.16, tz);
            if (sgn < 0) finMesh.rotation.y = Math.PI;
            packSwayPivot.add(markNamedPart(finMesh));

            const finTrim = makeMesh(
                `booster_fin_tip_${tag}`,
                makeRoundedBox(0.016 * S, 0.068 * S, 0.020 * S, 0.004 * S, 1, 2.2),
                matMetalBright
            );
            finTrim.position.set(tx + sgn * (L.rTank * 0.85 + 0.088 * S), ty - L.tankH * 0.16 - 0.075 * S, tz);
            packSwayPivot.add(finTrim);
        }

        // Articulated Vectoring Rocket Nozzle
        const nozzlePivot = markNamedPart(mountPivotAtLocal(
            `nozzle_${tag}_pivot`,
            packSwayPivot,
            [tx, ty - L.tankH * 0.48, tz],
            {
                role: 'thruster_nozzle',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-18, 18], z: [-12, 12] }
            }
        ));
        nozzlePivots[tag] = nozzlePivot;

        const nozzleBell = makeMesh(`rocket_nozzle_bell_${tag}`, makeLatheProfile(nozzleProfile, 18), matMetalDark);
        nozzlePivot.add(markNamedPart(nozzleBell));

        const nozzleGlowDisc = makeMesh(
            `rocket_nozzle_throat_${tag}`,
            makeLatheProfile([
                [0, -L.nozzleH * 0.88],
                [L.rNozzleBot * 0.72, -L.nozzleH * 0.88],
                [L.rNozzleBot * 0.68, -L.nozzleH * 0.78],
                [0, -L.nozzleH * 0.78]
            ], 14),
            matCore,
            false
        );
        nozzlePivot.add(nozzleGlowDisc);

        addSocket(`thruster_fx_${tag}`, nozzlePivot, [0, -L.nozzleH, 0], [Math.PI, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

    // ---- 7. Hero Asymmetric Storytelling Details ----
    // Right Side (+X): Analog Altimeter Gauge + Ripcord D-Ring Pull Handle
    const gaugeHousing = makeMesh(
        'altimeter_gauge_housing',
        makeLatheProfile([
            [0, -0.016 * S],
            [L.rGauge * 1.15, -0.016 * S],
            [L.rGauge * 1.18, 0.008 * S],
            [L.rGauge * 1.02, 0.014 * S],
            [0, 0.014 * S]
        ], 16),
        matMetalBright
    );
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(L.tankOffsetX, L.tankOffsetY - L.packPivotY + L.tankH * 0.04, L.tankOffsetZ + L.rTank + 0.006 * S);
    packSwayPivot.add(markNamedPart(gaugeHousing));

    mountSurfaceDecal('altimeter_dial_face', gaugeHousing, matAltimeterDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: packSwayPivot
    });

    const gaugeLens = makeMesh(
        'altimeter_glass_lens',
        makeLatheProfile([
            [0, 0],
            [L.rGauge * 0.94, 0],
            [L.rGauge * 0.88, 0.007 * S],
            [0, 0.010 * S]
        ], 14),
        matGaugeGlass,
        false
    );
    gaugeLens.rotation.x = Math.PI * 0.5;
    gaugeLens.position.set(gaugeHousing.position.x, gaugeHousing.position.y, gaugeHousing.position.z + 0.014 * S);
    packSwayPivot.add(gaugeLens);

    const ripcordCable = makeMesh(
        'ripcord_cable_r',
        makeTaperedTube([
            [L.chuteW * 0.45, L.chuteTopY - L.packPivotY - 0.01 * S, L.chuteCenterZ + 0.03 * S],
            [L.tankOffsetX + L.rTank * 0.65, -L.packPivotY + 0.04 * S, L.tankOffsetZ + L.rTank * 0.55],
            [L.tankOffsetX + L.rTank * 0.85, -L.packPivotY - 0.09 * S, L.tankOffsetZ + L.rTank * 0.20]
        ], 0.006 * S, 10, 6),
        matMetalDark
    );
    packSwayPivot.add(ripcordCable);

    const ripcordHandle = makeMesh(
        'ripcord_d_ring_handle',
        makeRoundedBox(0.046 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4),
        matDrogue
    );
    ripcordHandle.position.set(L.tankOffsetX + L.rTank * 0.86, -L.packPivotY - 0.11 * S, L.tankOffsetZ + L.rTank * 0.20);
    ripcordHandle.rotation.z = -0.22;
    packSwayPivot.add(markNamedPart(ripcordHandle));

    // Left Side (-X): Telemetry Whip Antenna + Reserve CO2 Inflator Canister
    const antennaBase = makeMesh(
        'telemetry_antenna_base',
        makeRoundedBox(0.032 * S, 0.040 * S, 0.032 * S, 0.008 * S, 2, 2.4),
        matMetalDark
    );
    antennaBase.position.set(-L.chuteW * 0.46, L.chuteTopY - L.packPivotY - 0.035 * S, L.chuteRearZ + 0.020 * S);
    packSwayPivot.add(antennaBase);

    const antennaMast = makeMesh(
        'telemetry_antenna_mast',
        makeTaperedTube([
            [antennaBase.position.x, antennaBase.position.y + 0.012 * S, antennaBase.position.z],
            [antennaBase.position.x - 0.012 * S, antennaBase.position.y + 0.13 * S, antennaBase.position.z - 0.012 * S],
            [antennaBase.position.x - 0.022 * S, antennaBase.position.y + 0.23 * S, antennaBase.position.z - 0.020 * S]
        ], [0.007 * S, 0.005 * S, 0.003 * S], 10, 6),
        matMetalBright
    );
    packSwayPivot.add(antennaMast);

    const antennaBeacon = makeMesh(
        'telemetry_beacon_tip',
        makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.0, seed: 7 }),
        matCore,
        false
    );
    antennaBeacon.position.set(antennaBase.position.x - 0.022 * S, antennaBase.position.y + 0.235 * S, antennaBase.position.z - 0.020 * S);
    packSwayPivot.add(antennaBeacon);

    const co2Bottle = makeMesh(
        'reserve_co2_canister_l',
        makeLatheProfile([
            [0, -0.065 * S],
            [L.rCo2, -0.065 * S],
            [L.rCo2, 0.042 * S],
            [L.rCo2 * 0.45, 0.068 * S],
            [0, 0.072 * S]
        ], 14),
        matMetalBright
    );
    co2Bottle.position.set(-L.tankOffsetX - L.rTank * 0.42, L.tankOffsetY - L.packPivotY + 0.03 * S, L.tankOffsetZ + L.rTank * 0.65);
    co2Bottle.rotation.z = 0.16;
    packSwayPivot.add(markNamedPart(co2Bottle));

    const co2Strap = makeMesh(
        'reserve_co2_clamp_l',
        makeRoundedBox(0.056 * S, 0.020 * S, 0.056 * S, 0.005 * S, 1, 2.2),
        matMetalDark
    );
    co2Strap.position.copy(co2Bottle.position);
    co2Strap.rotation.z = 0.16;
    packSwayPivot.add(co2Strap);

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOffset, [0, L.lidH * 0.92, lidHalfD - 0.010 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, -L.packPivotY + 0.01 * S, L.chuteCenterZ],
        halfExtents: [L.chuteW * 0.56, L.chuteH * 0.56, L.chuteD * 0.60],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_booster_l',
        type: 'capsule',
        parentNode: packSwayPivot,
        center: [-L.tankOffsetX, L.tankOffsetY - L.packPivotY - 0.03 * S, L.tankOffsetZ],
        radius: L.rTank * 1.15,
        height: L.tankH + L.nozzleH,
        axis: 'y',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_booster_r',
        type: 'capsule',
        parentNode: packSwayPivot,
        center: [L.tankOffsetX, L.tankOffsetY - L.packPivotY - 0.03 * S, L.tankOffsetZ],
        radius: L.rTank * 1.15,
        height: L.tankH + L.nozzleH,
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