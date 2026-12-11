// Asset: paratrooper_reserve_chute | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chest/back-mounted airborne reserve parachute container with recessed folded canopy bay,
// hinged ripcord deployment flap, articulated D-ring pull handle, torso-conformed straps, and side altimeter strobe pod.

export const meta = {
    id: 'paratrooper_reserve_chute',
    name: 'Paratrooper Reserve Chute',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'pullable_ripcord'],
    sceneTags: ['parachute', 'reserve_chute', 'paratrooper', 'military', 'backpack', 'wearable', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'arctic_drop', 'desert_sand'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasAltimeterPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Airborne Ready',
            values: { colorway: 'olive_drab', strapMode: 'worn', packBulk: 1.0, openAmount: 0.0, hasAltimeterPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Stowed Compact',
            values: { colorway: 'desert_sand', strapMode: 'tucked', packBulk: 0.85, openAmount: 0.0, hasAltimeterPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Arctic Heavy Drop',
            values: { colorway: 'arctic_drop', strapMode: 'worn', packBulk: 1.2, openAmount: 0.4, hasAltimeterPod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Deployment Strobe',
            values: { colorway: 'olive_drab', strapMode: 'worn', packBulk: 1.05, openAmount: 0.8, hasAltimeterPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Rig Stowed',
            values: { colorway: 'desert_sand', strapMode: 'tucked', packBulk: 1.1, openAmount: 0.2, hasAltimeterPod: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_jump_helmet', 'airborne_altimeter_watch', 'signal_flare_pouch', 'combat_drop_harness'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'arctic_drop', 'desert_sand'], 'olive_drab');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packBulk = clamp(options.packBulk, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasAltimeterPod = options.hasAltimeterPod !== undefined ? Boolean(options.hasAltimeterPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packBulk, openAmount, hasAltimeterPod, nightMode, scale: S });

    const PALETTES = {
        olive_drab: {
            canvas: '#4E5D46',
            webbing: '#2F342D',
            canopy: '#F28C28',
            ripcord: '#D94236',
            hardware: '#C89D4A',
            darkMetal: '#3A414A',
            beacon: '#FF9E2C',
            stencilInk: '#FFF6E5'
        },
        arctic_drop: {
            canvas: '#DCE5EE',
            webbing: '#465362',
            canopy: '#E85A2A',
            ripcord: '#D9383A',
            hardware: '#B8C4D0',
            darkMetal: '#38414C',
            beacon: '#00E5FF',
            stencilInk: '#2B3540'
        },
        desert_sand: {
            canvas: '#C6A97A',
            webbing: '#5E4630',
            canopy: '#F4F0E4',
            ripcord: '#C93B4B',
            hardware: '#D4A24C',
            darkMetal: '#423932',
            beacon: '#FF9E2C',
            stencilInk: '#3E2E1E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const backClearZ = Math.max(0.014 * S, (clr.backClearZ || 0.018) * S);
    const packW = 0.34 * S * (0.94 + 0.06 * packBulk);
    const packH = 0.25 * S * (0.95 + 0.05 * packBulk);
    const packD = 0.145 * S * packBulk;

    const L = strictLayout({
        S,
        backClearZ,
        padW: packW * 0.88,
        padH: packH * 0.86,
        padD: 0.022 * S,
        swayY: packH * 0.42,
        packW,
        packH,
        packD,
        packCenterY: -packH * 0.42,
        packCenterZ: packD * 0.5 + 0.010 * S,
        recessBorder: 0.028 * S,
        recessDepth: packD * 0.56,
        flapW: packW * 0.90,
        flapH: packH * 0.86,
        flapThick: 0.024 * S,
        flapHingeY: -0.018 * S,
        flapHingeZ: packD + 0.012 * S,
        strapW: 0.036 * S,
        strapThick: 0.010 * S,
        ripX: packW * 0.34,
        ripY: -packH * 0.32,
        ripZ: packD + 0.036 * S,
        rAlt: 0.044 * S,
        altLen: 0.048 * S,
        rBeacon: 0.022 * S,
        rRing: 0.024 * S,
        rSpring: 0.026 * S,
        torsoHalfW: (clr.torsoHalfW || 0.16) * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.22) * S
    });

    const matCanvas = makeMat('mat_chute_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_chute_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.76, metalness: 0.04, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matCanopy = makeMat('mat_chute_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.62, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matRipcord = makeMat('mat_chute_ripcord', 'cloth_accent', {
        color: pal.ripcord, roughness: 0.44, metalness: 0.08
    });
    const matHardware = makeMat('mat_chute_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_chute_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_altimeter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matBeacon = makeMat('mat_chute_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_chute_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencilInk;
        ctx.fillStyle = pal.stencilInk;
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE', w * 0.5, h * 0.34, w * 0.78);
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.fillText('T-10R // PULL', w * 0.5, h * 0.62, w * 0.78);
        ctx.fillStyle = pal.ripcord;
        for (let i = 0; i < 4; i++) {
            const x0 = w * (0.18 + i * 0.18);
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.84);
            ctx.lineTo(x0 + w * 0.07, h * 0.74);
            ctx.lineTo(x0 + w * 0.12, h * 0.74);
            ctx.lineTo(x0 + w * 0.05, h * 0.84);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: true });

    const matAltimeterDecal = makeCanvasDecal('mat_altimeter_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#1B2228';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8F1F5';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF5A36';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.5, -Math.PI * 0.1);
        ctx.stroke();
        ctx.strokeStyle = '#E8F1F5';
        ctx.fillStyle = '#E8F1F5';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = rad * (i % 3 === 0 ? 0.64 : 0.74);
            const r1 = rad * 0.86;
            ctx.lineWidth = i % 3 === 0 ? w * 0.024 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.font = `bold ${Math.round(w * 0.12)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALT FT', cx, cy + rad * 0.34, rad * 0.9);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * rad * 0.66, cy + Math.sin(-0.65) * rad * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.35, metalness: 0.05, clipCircle: true, transparent: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#38E8A8', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        if (matByName.mat_chute_canvas) matByName.mat_chute_canvas.color.set(p.canvas);
        if (matByName.mat_chute_webbing) matByName.mat_chute_webbing.color.set(p.webbing);
        if (matByName.mat_chute_canopy) matByName.mat_chute_canopy.color.set(p.canopy);
        if (matByName.mat_chute_ripcord) matByName.mat_chute_ripcord.color.set(p.ripcord);
        if (matByName.mat_chute_hardware) matByName.mat_chute_hardware.color.set(p.hardware);
        if (matByName.mat_chute_dark_metal) matByName.mat_chute_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_chute_beacon) {
            matByName.mat_chute_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_chute_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_chute_beacon, p.beacon, 1.5);
        }
    });

    // 1. Stationary Mounting Backing Plate & Harness Anchor Hardware on animGroup (facing -Z at z = 0)
    const backPad = markNamedPart(makeMesh(
        'harness_back_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.010 * S, 2, 2.4),
        matWebbing
    ));
    backPad.position.set(0, 0, L.padD * 0.5);
    animGroup.add(backPad);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const anchorX = sx * (L.padW * 0.36);
        const topClasp = makeMesh(
            `mount_clasp_top_${tag}`,
            makeRoundedBox(0.044 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, 2.3),
            matHardware
        );
        topClasp.position.set(anchorX, L.padH * 0.42, L.padD * 0.85);
        const botClasp = makeMesh(
            `mount_clasp_bot_${tag}`,
            makeRoundedBox(0.040 * S, 0.032 * S, 0.024 * S, 0.007 * S, 2, 2.3),
            matDarkMetal
        );
        botClasp.position.set(anchorX, -L.padH * 0.40, L.padD * 0.85);
        const riserWeb = makeMesh(
            `back_riser_bar_${tag}`,
            makeRoundedBox(L.strapW, L.padH * 0.84, 0.010 * S, 0.003 * S, 2, 2.2),
            matWebbing
        );
        riserWeb.position.set(anchorX, 0, 0.004 * S);
        animGroup.add(topClasp, botClasp, riserWeb);
    }

    if (strapMode === 'worn') {
        const shoulderEndY = Math.min(L.shoulderBridgeY * 0.62, 0.16 * S);
        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sx * (L.padW * 0.36), L.padH * 0.40, L.padD * 0.72],
                [sx * (L.padW * 0.38), -L.padH * 0.38, L.padD * 0.72],
                {
                    mode: 'over_shoulder',
                    clearance: 0.014 * S,
                    strapWidth: L.strapW * 1.05,
                    strapThick: L.strapThick,
                    inBackMountSpace: true,
                    zeroOrigin: false
                }
            );
            const shoulderStrap = markNamedPart(makeMesh(`shoulder_harness_${tag}`, strapGeo, matWebbing));
            animGroup.add(shoulderStrap);

            const quickSnap = makeMesh(
                `shoulder_snap_hook_${tag}`,
                makeRoundedBox(0.034 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.3),
                matHardware
            );
            quickSnap.position.set(sx * (L.padW * 0.36), shoulderEndY, -0.024 * S);
            animGroup.add(quickSnap);
        }
        const chestBandGeo = makeTorsoConformedStrap(
            clr,
            [-L.padW * 0.36, -0.02 * S, L.padD * 0.70],
            [L.padW * 0.36, -0.02 * S, L.padD * 0.70],
            {
                mode: 'cross_chest',
                clearance: 0.018 * S,
                strapWidth: L.strapW * 0.85,
                strapThick: L.strapThick * 0.9,
                inBackMountSpace: true,
                zeroOrigin: false
            }
        );
        animGroup.add(markNamedPart(makeMesh('chest_sternum_strap', chestBandGeo, matWebbing)));
    } else {
        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const tuckedLoop = makeMesh(
                `tucked_riser_loop_${tag}`,
                makeTaperedTube(
                    [
                        [sx * (L.padW * 0.34), L.padH * 0.34, 0.008 * S],
                        [sx * (L.padW * 0.18), L.padH * 0.42, 0.006 * S],
                        [sx * (L.padW * 0.16), -L.padH * 0.34, 0.006 * S],
                        [sx * (L.padW * 0.34), -L.padH * 0.32, 0.008 * S]
                    ],
                    0.011 * S, 12, 8, { profile: 'strap', aspect: 0.45 }
                ),
                matWebbing
            );
            animGroup.add(tuckedLoop);
        }
    }

    // 2. Main Articulated Pack Container under pack_sway_pivot (strict -4 deg X cap prevents back clipping)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Recessed main parachute container bay (+Z face opens into folded canopy interior)
    const mainShell = markNamedPart(makeMesh(
        'reserve_pack_shell',
        makeRecessedPanel(L.packW, L.packH, L.packD, L.recessBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' }),
        matCanvas
    ));
    mainShell.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(mainShell);

    // Sculpted top & bottom corner reinforcement bumpers
    for (const [idx, sy] of [-1, 1].entries()) {
        const bumper = makeMesh(
            idx === 0 ? 'pack_bumper_bot' : 'pack_bumper_top',
            makeRoundedBox(L.packW * 0.92, 0.026 * S, L.packD * 0.88, 0.008 * S, 2, 2.4),
            matWebbing
        );
        bumper.position.set(0, L.packCenterY + sy * (L.packH * 0.505), L.packCenterZ - 0.004 * S);
        packSwayPivot.add(bumper);
    }

    // Top-down detail: Grab carry handle & dual static-line D-rings on top crown
    const topCarryHandle = markNamedPart(makeMesh(
        'top_carry_handle',
        makeTaperedTube(
            [
                [-L.packW * 0.24, L.packCenterY + L.packH * 0.50, L.packCenterZ - 0.010 * S],
                [-L.packW * 0.16, L.packCenterY + L.packH * 0.62, L.packCenterZ - 0.010 * S],
                [L.packW * 0.16, L.packCenterY + L.packH * 0.62, L.packCenterZ - 0.010 * S],
                [L.packW * 0.24, L.packCenterY + L.packH * 0.50, L.packCenterZ - 0.010 * S]
            ],
            0.011 * S, 14, 8, { profile: 'strap', aspect: 0.55 }
        ),
        matWebbing
    ));
    packSwayPivot.add(topCarryHandle);

    // Twin vertical cinch straps with brass buckles wrapping container sides
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cinchX = sx * (L.packW * 0.30);
        const strapTop = makeMesh(
            `cinch_strap_top_${tag}`,
            makeRoundedBox(L.strapW * 0.88, 0.016 * S, L.packD * 0.96, 0.004 * S, 2, 2.2),
            matWebbing
        );
        strapTop.position.set(cinchX, L.packCenterY + L.packH * 0.518, L.packCenterZ);
        const strapBot = makeMesh(
            `cinch_strap_bot_${tag}`,
            makeRoundedBox(L.strapW * 0.88, 0.016 * S, L.packD * 0.96, 0.004 * S, 2, 2.2),
            matWebbing
        );
        strapBot.position.set(cinchX, L.packCenterY - L.packH * 0.518, L.packCenterZ);
        const buckle = makeMesh(
            `cinch_buckle_${tag}`,
            makeRoundedBox(L.strapW * 1.15, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.3),
            matHardware
        );
        buckle.position.set(cinchX, L.packCenterY - L.packH * 0.44, L.packCenterZ + L.packD * 0.50);
        packSwayPivot.add(strapTop, strapBot, buckle);
    }

    // 3. Recessed Interior: Folded Reserve Canopy Bundle, Pilot Chute Launch Spring & Bridle
    const innerW = L.packW - L.recessBorder * 2.15;
    const innerH = L.packH - L.recessBorder * 2.15;
    const innerZ = L.packCenterZ + L.packD * 0.5 - L.recessDepth * 0.55;

    const canopyCore = markNamedPart(makeMesh(
        'folded_canopy_core',
        makeRoundedBox(innerW * 0.92, innerH * 0.88, L.recessDepth * 0.72, 0.016 * S, 2, 2.5),
        matCanopy
    ));
    canopyCore.position.set(0, L.packCenterY, innerZ);
    packSwayPivot.add(canopyCore);

    for (const [idx, sy] of [-1, 0, 1].entries()) {
        const pleat = makeMesh(
            `canopy_pleat_${idx + 1}`,
            makeRoundedBox(innerW * 0.86, innerH * 0.22, 0.022 * S, 0.008 * S, 2, 2.4),
            matCanopy
        );
        pleat.position.set(0, L.packCenterY + sy * (innerH * 0.26), innerZ + L.recessDepth * 0.34);
        packSwayPivot.add(pleat);
    }

    // Coiled steel pilot-chute launch spring in center of canopy bay
    const springGeo = makeLatheProfile([
        [0, 0],
        [L.rSpring, 0],
        [L.rSpring * 1.04, 0.010 * S],
        [L.rSpring * 0.82, 0.018 * S],
        [L.rSpring * 1.04, 0.026 * S],
        [L.rSpring * 0.88, 0.034 * S],
        [0, 0.036 * S]
    ], 16);
    springGeo.rotateX(Math.PI * 0.5);
    const pilotSpring = markNamedPart(makeMesh('pilot_chute_spring', springGeo, matHardware));
    pilotSpring.position.set(0, L.packCenterY, innerZ + L.recessDepth * 0.28);
    packSwayPivot.add(pilotSpring);

    // 4. Hinged Reserve Deployment Flap (flap_lid_pivot -> flap_lid_offset)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapOpenRad = -openAmount * (88 * Math.PI / 180);
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [flapOpenRad, 0, 0]);

    const flapPanel = markNamedPart(makeMesh(
        'deployment_flap_panel',
        makeRoundedBox(L.flapW, L.flapH, L.flapThick, 0.010 * S, 2, 2.5),
        matCanvas
    ));
    flapPanel.position.set(0, -L.flapH * 0.48, L.flapThick * 0.45);
    flapLidOffset.add(flapPanel);

    // Flap outer edge piping & twin lower tuck-tab straps
    const flapTrimTop = makeMesh(
        'flap_hinge_welt',
        makeRoundedBox(L.flapW * 0.94, 0.022 * S, L.flapThick * 1.25, 0.006 * S, 2, 2.3),
        matWebbing
    );
    flapTrimTop.position.set(0, -0.010 * S, L.flapThick * 0.40);
    flapLidOffset.add(flapTrimTop);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pinTab = makeMesh(
            `flap_pin_tab_${tag}`,
            makeRoundedBox(0.042 * S, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matWebbing
        );
        pinTab.position.set(sx * (L.flapW * 0.28), -L.flapH * 0.88, L.flapThick * 0.92);
        const grommet = makeMesh(
            `flap_grommet_${tag}`,
            makeLatheProfile([
                [0, 0],
                [0.013 * S, 0],
                [0.013 * S, 0.008 * S],
                [0, 0.008 * S]
            ], 12),
            matHardware
        );
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(sx * (L.flapW * 0.28), -L.flapH * 0.84, L.flapThick * 1.18);
        flapLidOffset.add(pinTab, grommet);
    }

    // Stencil decal mounted cleanly on unobstructed outer +Z face of deployment flap
    mountSurfaceDecal(
        'decal_flap_stencil',
        flapPanel,
        matStencilDecal,
        [L.flapW * 0.68, L.flapH * 0.44],
        { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.018 * S], conformToSurface: 'auto', parent: flapLidOffset }
    );

    // 5. Articulated Ripcord D-Ring Handle & Braided Housing (ripcord_pivot -> ripcord_offset)
    const ripcordPivot = markNamedPart(mountPivotAtLocal('ripcord_pivot', packSwayPivot, [L.ripX, L.ripY, L.ripZ], {
        role: 'ripcord_handle',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 25], z: [-25, 25] },
        defaultOpenRatio: openAmount
    }));

    const ripcordOffset = makeOffsetGroup(
        ripcordPivot,
        'ripcord_offset',
        [-openAmount * 0.55, 0, openAmount * 0.22],
        [0, 0, openAmount * 0.022 * S]
    );

    const ripPocket = makeMesh(
        'ripcord_pocket_sheath',
        makeRoundedBox(0.050 * S, 0.068 * S, 0.022 * S, 0.007 * S, 2, 2.3),
        matWebbing
    );
    ripPocket.position.set(L.ripX, L.ripY + 0.018 * S, L.ripZ - 0.016 * S);
    packSwayPivot.add(ripPocket);

    const ripHandleLoop = markNamedPart(makeMesh(
        'ripcord_d_ring',
        makeTaperedTube(
            [
                [-0.026 * S, 0.020 * S, 0],
                [0.026 * S, 0.020 * S, 0],
                [0.032 * S, -0.022 * S, 0.012 * S],
                [0, -0.038 * S, 0.016 * S],
                [-0.032 * S, -0.022 * S, 0.012 * S],
                [-0.026 * S, 0.020 * S, 0]
            ],
            0.009 * S, 20, 8, { closed: true }
        ),
        matRipcord
    ));
    const ripFerrule = makeMesh(
        'ripcord_ferrule',
        makeRoundedBox(0.024 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2),
        matHardware
    );
    ripFerrule.position.set(0, 0.022 * S, 0);
    ripcordOffset.add(ripHandleLoop, ripFerrule);

    // Braided metallic ripcord housing cable routing from top edge into ripcord pocket
    const ripCable = makeMesh(
        'ripcord_housing_cable',
        makeTaperedTube(
            [
                [L.packW * 0.14, L.packCenterY + L.packH * 0.44, L.packCenterZ + L.packD * 0.46],
                [L.packW * 0.34, L.packCenterY + L.packH * 0.40, L.packCenterZ + L.packD * 0.50],
                [L.ripX, L.ripY + 0.032 * S, L.ripZ - 0.008 * S]
            ],
            0.0075 * S, 12, 8
        ),
        matDarkMetal
    );
    packSwayPivot.add(ripCable);

    // 6. Asymmetric Side Narrative Gear: Left Altimeter & Rescue Strobe Pod + Right Pin-Check Tag
    if (hasAltimeterPod) {
        const podX = -L.packW * 0.50 - 0.014 * S;
        const podY = L.packCenterY + 0.010 * S;
        const podZ = L.packCenterZ + 0.006 * S;

        const podMount = markNamedPart(makeMesh(
            'altimeter_pod_cradle',
            makeRoundedBox(0.044 * S, 0.125 * S, 0.088 * S, 0.010 * S, 2, 2.4),
            matDarkMetal
        ));
        podMount.position.set(podX, podY, podZ);
        packSwayPivot.add(podMount);

        // Barometric altimeter cylinder facing +Z for clear front-3/4 readability
        const altGeo = makeLatheProfile([
            [0, 0],
            [L.rAlt, 0],
            [L.rAlt * 1.03, L.altLen * 0.25],
            [L.rAlt * 1.03, L.altLen * 0.85],
            [L.rAlt * 0.94, L.altLen],
            [0, L.altLen]
        ], 20);
        altGeo.rotateX(Math.PI * 0.5);
        const altBody = markNamedPart(makeMesh('altimeter_gauge_body', altGeo, matDarkMetal));
        altBody.position.set(podX - 0.008 * S, podY - 0.016 * S, podZ + 0.012 * S);
        packSwayPivot.add(altBody);

        const dialDiam = L.rAlt * 2 * 0.86;
        mountSurfaceDecal(
            'decal_altimeter_face',
            altBody,
            matAltimeterDecal,
            [dialDiam, dialDiam],
            { face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: packSwayPivot }
        );

        const glassGeo = makeLatheProfile([
            [0, 0],
            [L.rAlt * 0.88, 0],
            [L.rAlt * 0.86, 0.008 * S],
            [0, 0.011 * S]
        ], 16);
        glassGeo.rotateX(Math.PI * 0.5);
        const altGlass = makeMesh('altimeter_bezel_glass', glassGeo, matGlass, false);
        altGlass.position.set(podX - 0.008 * S, podY - 0.016 * S, podZ + 0.012 * S + L.altLen + 0.005 * S);
        packSwayPivot.add(altGlass);

        // Emergency rescue strobe beacon dome on top of pod (localized emissive accent)
        const beaconBase = makeMesh(
            'strobe_beacon_collar',
            makeLatheProfile([
                [0, 0],
                [L.rBeacon * 1.18, 0],
                [L.rBeacon * 1.12, 0.016 * S],
                [0, 0.016 * S]
            ], 14),
            matHardware
        );
        beaconBase.position.set(podX - 0.006 * S, podY + 0.056 * S, podZ);
        const beaconDome = markNamedPart(makeMesh(
            'strobe_beacon_lens',
            makeLatheProfile([
                [0, 0],
                [L.rBeacon, 0],
                [L.rBeacon * 0.92, 0.022 * S],
                [L.rBeacon * 0.55, 0.036 * S],
                [0, 0.040 * S]
            ], 14),
            matBeacon,
            false
        ));
        beaconDome.position.set(podX - 0.006 * S, podY + 0.070 * S, podZ);
        packSwayPivot.add(beaconBase, beaconDome);

        // Static-line snap shackle strut linking pod to main pack
        makeStrutBetween(
            'pod_bridge_bar',
            [-L.packW * 0.45, podY, podZ],
            [podX, podY, podZ],
            0.012 * S,
            matHardware,
            { parent: packSwayPivot, embed: 0.012 * S }
        );
    }

    // Asymmetric right-flank spare inspection pouch & brass carabiner clip
    const sidePouch = markNamedPart(makeMesh(
        'right_inspection_pouch',
        makeRoundedBox(0.036 * S, 0.092 * S, 0.068 * S, 0.009 * S, 2, 2.4),
        matWebbing
    ));
    sidePouch.position.set(L.packW * 0.50 + 0.010 * S, L.packCenterY - 0.012 * S, L.packCenterZ - 0.004 * S);
    const sideHook = makeMesh(
        'static_line_carabiner',
        makeTaperedTube(
            [
                [L.packW * 0.50, L.packCenterY + 0.056 * S, L.packCenterZ],
                [L.packW * 0.56, L.packCenterY + 0.056 * S, L.packCenterZ + 0.012 * S],
                [L.packW * 0.55, L.packCenterY + 0.022 * S, L.packCenterZ + 0.012 * S],
                [L.packW * 0.50, L.packCenterY + 0.026 * S, L.packCenterZ]
            ],
            0.0065 * S, 12, 8, { closed: true }
        ),
        matHardware
    );
    packSwayPivot.add(sidePouch, sideHook);

    // 7. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.packCenterY, L.packCenterZ + 0.012 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', flapLidOffset, [0, -L.flapH * 0.48, L.flapThick + 0.008 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_reserve_pack',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ],
        halfExtents: [L.packW * 0.52, L.packH * 0.52, L.packD * 0.54],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_deployment_flap',
        type: 'box',
        parentNode: flapLidOffset,
        center: [0, -L.flapH * 0.48, L.flapThick * 0.5],
        halfExtents: [L.flapW * 0.50, L.flapH * 0.50, L.flapThick * 0.70],
        layer: 'equipment'
    });
    if (hasAltimeterPod) {
        addCollider({
            name: 'col_altimeter_pod',
            type: 'box',
            parentNode: packSwayPivot,
            center: [-L.packW * 0.52 - 0.012 * S, L.packCenterY + 0.015 * S, L.packCenterZ + 0.015 * S],
            halfExtents: [0.036 * S, 0.082 * S, 0.056 * S],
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