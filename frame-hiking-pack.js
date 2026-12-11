// Asset: frame_hiking_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// External tubular-frame hiking rucksack with conformed straps, hinged storm lid & asymmetric camp gear.

export const meta = {
    id: 'frame_hiking_pack',
    name: 'Frame Hiking Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_lid', 'carry_gear'],
    sceneTags: ['backpack', 'hiking', 'camping', 'wearable', 'back_mount', 'outdoor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_ranger', options: ['alpine_ranger', 'summit_ember', 'glacier_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCampingGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Trail Loadout', values: { colorway: 'alpine_ranger', strapMode: 'worn', packHeight: 1.0, openAmount: 0.0, hasCampingGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Daypack Stowed', values: { colorway: 'alpine_ranger', strapMode: 'tucked', packHeight: 0.85, openAmount: 0.0, hasCampingGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Summit Expedition', values: { colorway: 'summit_ember', strapMode: 'worn', packHeight: 1.2, openAmount: 0.0, hasCampingGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Camp Open', values: { colorway: 'glacier_cobalt', strapMode: 'worn', packHeight: 1.05, openAmount: 0.6, hasCampingGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stowed Camp Pack', values: { colorway: 'summit_ember', strapMode: 'tucked', packHeight: 1.1, openAmount: 0.4, hasCampingGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ranger_compass_hat', 'alpine_trekking_poles', 'trail_camp_lantern', 'ranger_canvas_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_ranger', 'summit_ember', 'glacier_cobalt'], 'alpine_ranger');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packHeight = clamp(options.packHeight, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCampingGear = options.hasCampingGear !== undefined ? Boolean(options.hasCampingGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packHeight, openAmount, hasCampingGear, nightMode, scale: S });

    const PALETTES = {
        alpine_ranger: {
            canvas: '#3B6E4C',
            canvasDark: '#2A4E36',
            leather: '#6E4427',
            frame: '#B8C4D0',
            brass: '#D4A24C',
            bedroll: '#D9B67A',
            canteen: '#C94B3B',
            glow: '#FF9E2C',
            badgeBg: '#244230'
        },
        summit_ember: {
            canvas: '#B84233',
            canvasDark: '#822B21',
            leather: '#5A3A22',
            frame: '#525964',
            brass: '#D8A852',
            bedroll: '#E8D8B8',
            canteen: '#3B8C5A',
            glow: '#FFB347',
            badgeBg: '#5C1E18'
        },
        glacier_cobalt: {
            canvas: '#2F5FA8',
            canvasDark: '#204278',
            leather: '#4E3829',
            frame: '#C2CDD8',
            brass: '#CFA052',
            bedroll: '#DDE6EE',
            canteen: '#E07A2E',
            glow: '#00E5FF',
            badgeBg: '#19325C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const backClear = Math.max(0.016, clr.backClearZ || 0.02);
    const frameW = 0.30 * S;
    const frameH = 0.50 * S * packHeight;
    const frameZ = (backClear + 0.018) * S;
    const swayY = 0.14 * S * packHeight;
    const bodyW = 0.275 * S;
    const bodyH = 0.36 * S * packHeight;
    const bodyD = 0.165 * S;
    const bodyCenterY = -0.15 * S * packHeight;
    const bodyCenterZ = 0.012 * S + bodyD * 0.5;
    const bodyTopY = bodyCenterY + bodyH * 0.5;
    const bodyBotY = bodyCenterY - bodyH * 0.5;
    const lidW = bodyW * 1.04;
    const lidH = 0.068 * S;
    const lidD = bodyD * 1.06;
    const lidHingeY = bodyTopY + 0.008 * S;
    const lidHingeZ = 0.014 * S;

    const L = strictLayout({
        S,
        packHeight,
        backClear: backClear * S,
        frameW,
        frameH,
        frameZ,
        swayY,
        frameTopY: 0.095 * S * packHeight,
        frameBotY: -frameH + 0.095 * S * packHeight,
        rFrame: 0.0115 * S,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        bodyCenterZ,
        bodyTopY,
        bodyBotY,
        lidW,
        lidH,
        lidD,
        lidHingeY,
        lidHingeZ,
        rRoll: 0.056 * S,
        rollLen: 0.34 * S,
        rCanteen: 0.044 * S,
        rPole: 0.0085 * S,
        rLantern: 0.032 * S,
        torsoHalfW: (clr.torsoHalfW || 0.16) * S
    });

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matCanvasDark = makeMat('mat_pack_canvas_dark', 'primary_surface', {
        color: pal.canvasDark, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_frame_metal', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBedroll = makeMat('mat_bedroll_cloth', 'cloth_accent', {
        color: pal.bedroll, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCanteen = makeMat('mat_canteen_enamel', 'secondary_trim', {
        color: pal.canteen, roughness: 0.38, metalness: 0.14
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matPatch = makeCanvasDecal('mat_trail_patch', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.91, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.58, cy + rad * 0.24);
        ctx.lineTo(cx - rad * 0.14, cy - rad * 0.36);
        ctx.lineTo(cx + rad * 0.12, cy + rad * 0.02);
        ctx.lineTo(cx + rad * 0.32, cy - rad * 0.22);
        ctx.lineTo(cx + rad * 0.58, cy + rad * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.glow;
        ctx.beginPath();
        ctx.arc(cx + rad * 0.28, cy - rad * 0.44, rad * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PEAK', cx, cy + rad * 0.54, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_ranger;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_canvas_dark) matByName.mat_pack_canvas_dark.color.set(p.canvasDark);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.frame);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_bedroll_cloth) matByName.mat_bedroll_cloth.color.set(p.bedroll);
        if (matByName.mat_canteen_enamel) matByName.mat_canteen_enamel.color.set(p.canteen);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_core, p.glow, 0.22);
            setNightEmissive(matByName.mat_lantern_core, p.glow, 1.5);
        }
    });

    // ---- 1. Back Harness & Conformed Straps on animGroup ----
    const backPad = markNamedPart(makeMesh(
        'harness_back_pad',
        makeRoundedBox(L.frameW * 0.86, L.frameH * 0.62, 0.028 * S, 0.011 * S, 2, 2.5),
        matCanvasDark
    ));
    backPad.position.set(0, L.swayY - L.frameH * 0.34, L.backClear * 0.72);
    animGroup.add(backPad);

    const lumbarCushion = makeMesh(
        'harness_lumbar_cushion',
        makeRoundedBox(L.frameW * 0.96, 0.095 * S, 0.036 * S, 0.014 * S, 2, 2.5),
        matLeather
    );
    lumbarCushion.position.set(0, L.swayY + L.frameBotY + 0.065 * S, L.backClear * 0.85);
    animGroup.add(lumbarCushion);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const bracket = makeMesh(
            `harness_mount_bracket_${tag}`,
            makeRoundedBox(0.034 * S, 0.055 * S, 0.036 * S, 0.009 * S, 2, 2.4),
            matBrass
        );
        bracket.position.set(sgn * L.frameW * 0.44, L.swayY, L.frameZ * 0.65);
        animGroup.add(bracket);

        if (strapMode === 'worn') {
            const topAnchor = [sgn * L.frameW * 0.36, L.swayY - 0.01 * S, L.backClear * 0.55];
            const botAnchor = [sgn * L.frameW * 0.42, L.swayY + L.frameBotY + 0.06 * S, L.backClear * 0.55];
            const strapGeo = makeTorsoConformedStrap(clr, topAnchor, botAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.013 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matLeather)));

            const hipWing = makeMesh(
                `hip_belt_wing_${tag}`,
                makeRoundedBox(0.055 * S, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.4),
                matLeather
            );
            hipWing.position.set(sgn * (L.frameW * 0.46 + 0.018 * S), L.swayY + L.frameBotY + 0.065 * S, -0.022 * S);
            hipWing.rotation.y = sgn * 0.24;
            animGroup.add(hipWing);
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_${tag}`,
                makeTaperedTube([
                    [sgn * L.frameW * 0.34, L.swayY - 0.02 * S, L.backClear * 0.72],
                    [sgn * L.frameW * 0.36, L.swayY - 0.14 * S, L.backClear * 0.32],
                    [sgn * L.frameW * 0.36, L.swayY - 0.28 * S, L.backClear * 0.58]
                ], [0.020 * S, 0.022 * S, 0.018 * S], 10, 6, { profile: 'strap', aspect: 0.38 }),
                matLeather
            );
            const tuckedBuckle = makeMesh(
                `tucked_buckle_${tag}`,
                makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4),
                matBrass
            );
            tuckedBuckle.position.set(sgn * L.frameW * 0.36, L.swayY - 0.22 * S, L.backClear * 0.42);
            animGroup.add(tuckedLoop, tuckedBuckle);
        }
    }

    // ---- 2. Main Pack Sway Pivot & External Tubular Frame ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.frameZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const halfFW = L.frameW * 0.5;
    const frameUShape = makeMesh(
        'external_frame_hoop',
        makeTaperedTube([
            [-halfFW, L.frameBotY, 0],
            [-halfFW, L.frameTopY - 0.04 * S, 0],
            [-halfFW * 0.88, L.frameTopY, 0.012 * S],
            [0, L.frameTopY + 0.026 * S, 0.022 * S],
            [halfFW * 0.88, L.frameTopY, 0.012 * S],
            [halfFW, L.frameTopY - 0.04 * S, 0],
            [halfFW, L.frameBotY, 0]
        ], L.rFrame, 28, 8),
        matFrame
    );
    packSwayPivot.add(markNamedPart(frameUShape));

    const crossYs = [L.frameBotY + 0.03 * S, L.bodyCenterY, L.bodyTopY - 0.02 * S];
    for (let i = 0; i < crossYs.length; i++) {
        const cy = crossYs[i];
        const bar = makeMesh(
            `frame_crossbar_${i + 1}`,
            makeTaperedTube([
                [-halfFW, cy, 0],
                [0, cy, -0.010 * S],
                [halfFW, cy, 0]
            ], L.rFrame * 0.84, 10, 8),
            matFrame
        );
        packSwayPivot.add(bar);
    }

    const bottomShelf = makeMesh(
        'frame_bottom_shelf',
        makeTaperedTube([
            [-halfFW, L.frameBotY + 0.006 * S, 0],
            [-halfFW * 0.88, L.frameBotY + 0.006 * S, L.bodyD * 0.86],
            [halfFW * 0.88, L.frameBotY + 0.006 * S, L.bodyD * 0.86],
            [halfFW, L.frameBotY + 0.006 * S, 0]
        ], L.rFrame * 0.88, 16, 8),
        matFrame
    );
    packSwayPivot.add(bottomShelf);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        for (let c = 0; c < 2; c++) {
            const clampY = c === 0 ? L.bodyTopY - 0.04 * S : L.bodyBotY + 0.05 * S;
            const sleeve = makeMesh(
                `frame_clamp_${tag}_${c + 1}`,
                makeRoundedBox(0.030 * S, 0.026 * S, 0.032 * S, 0.007 * S, 2, 2.4),
                matBrass
            );
            sleeve.position.set(sgn * halfFW, clampY, 0.006 * S);
            packSwayPivot.add(sleeve);
        }
        const footCap = makeMesh(
            `frame_foot_cap_${tag}`,
            makeLatheProfile([
                [0, -0.016 * S], [L.rFrame * 1.25, -0.016 * S],
                [L.rFrame * 1.32, 0.012 * S], [0, 0.012 * S]
            ], 10),
            matLeather
        );
        footCap.position.set(sgn * halfFW, L.frameBotY, 0);
        packSwayPivot.add(footCap);
    }

    // ---- 3. Primary Rucksack Body, Recessed Opening & Pockets ----
    const mainBody = markNamedPart(makeMesh(
        'pack_main_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 3, 2.45, 1.07),
        matCanvas
    ));
    mainBody.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(mainBody);

    const baseReinforce = makeMesh(
        'pack_base_leather_boot',
        makeRoundedBox(L.bodyW * 1.02, 0.068 * S, L.bodyD * 1.02, 0.020 * S, 2, 2.4),
        matLeather
    );
    baseReinforce.position.set(0, L.bodyBotY + 0.026 * S, L.bodyCenterZ);
    packSwayPivot.add(baseReinforce);

    const topOpeningRecess = makeMesh(
        'pack_mouth_recess',
        makeRecessedPanel(L.bodyW * 0.84, 0.046 * S, L.bodyD * 0.80, 0.018 * S, 0.032 * S, 0.005 * S, { upAxis: '+y' }),
        matCanvasDark
    );
    topOpeningRecess.position.set(0, L.bodyTopY - 0.012 * S, L.bodyCenterZ);
    packSwayPivot.add(topOpeningRecess);

    const innerBundle = makeMesh(
        'pack_inner_supply_bundle',
        makeRoundedBox(L.bodyW * 0.62, 0.044 * S, L.bodyD * 0.56, 0.018 * S, 2, 2.5),
        matBedroll
    );
    innerBundle.position.set(0, L.bodyTopY - 0.008 * S, L.bodyCenterZ);
    packSwayPivot.add(innerBundle);

    const frontPocketTop = markNamedPart(makeMesh(
        'pack_front_pocket_top',
        makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.34, 0.058 * S, 0.018 * S, 2, 2.45),
        matCanvasDark
    ));
    frontPocketTop.position.set(0, L.bodyCenterY + L.bodyH * 0.14, L.bodyCenterZ + L.bodyD * 0.5 + 0.016 * S);
    packSwayPivot.add(frontPocketTop);

    mountSurfaceDecal('trail_crest_decal', frontPocketTop, matPatch, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: packSwayPivot
    });

    const frontPocketBot = makeMesh(
        'pack_front_pocket_bot',
        makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.28, 0.064 * S, 0.018 * S, 2, 2.45),
        matCanvas
    );
    frontPocketBot.position.set(0, L.bodyBotY + L.bodyH * 0.21, L.bodyCenterZ + L.bodyD * 0.5 + 0.018 * S);
    packSwayPivot.add(frontPocketBot);

    const zipBar = makeMesh(
        'front_pocket_zipper',
        makeRoundedBox(L.bodyW * 0.62, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.2),
        matBrass
    );
    zipBar.position.set(0, L.bodyBotY + L.bodyH * 0.32, L.bodyCenterZ + L.bodyD * 0.5 + 0.048 * S);
    packSwayPivot.add(zipBar);

    const beaconTag = makeMesh(
        'trail_beacon_tag',
        makeRoundedBox(0.032 * S, 0.018 * S, 0.010 * S, 0.004 * S, 2, 2.3),
        matGlow,
        false
    );
    beaconTag.position.set(-L.bodyW * 0.24, L.bodyBotY + L.bodyH * 0.14, L.bodyCenterZ + L.bodyD * 0.5 + 0.049 * S);
    packSwayPivot.add(beaconTag);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sidePocket = makeMesh(
            `pack_side_pocket_${tag}`,
            makeRoundedBox(0.056 * S, L.bodyH * 0.44, L.bodyD * 0.66, 0.016 * S, 2, 2.45),
            matCanvasDark
        );
        sidePocket.position.set(sgn * (L.bodyW * 0.5 + 0.016 * S), L.bodyCenterY - 0.02 * S, L.bodyCenterZ + 0.006 * S);
        packSwayPivot.add(sidePocket);

        const strapZ = L.bodyCenterZ + L.bodyD * 0.5 + 0.046 * S;
        const frontStrap = makeMesh(
            `front_cinch_strap_${tag}`,
            makeRoundedBox(0.026 * S, L.bodyH * 0.72, 0.012 * S, 0.004 * S, 2, 2.3),
            matLeather
        );
        frontStrap.position.set(sgn * L.bodyW * 0.27, L.bodyCenterY + 0.02 * S, strapZ);
        const frontBuckle = makeMesh(
            `front_cinch_buckle_${tag}`,
            makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        frontBuckle.position.set(sgn * L.bodyW * 0.27, L.bodyCenterY - 0.02 * S, strapZ + 0.005 * S);
        packSwayPivot.add(frontStrap, frontBuckle);
    }

    // ---- 4. Articulated Top Storm Lid (flap_lid_pivot -> flap_lid_offset) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.48), 0, 0]
    });

    const lidShell = markNamedPart(makeMesh(
        'lid_hood_shell',
        makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.024 * S, 3, 2.5, 0.92),
        matCanvas
    ));
    lidShell.position.set(0, L.lidH * 0.36, L.lidD * 0.48);
    lidOffset.add(lidShell);

    const lidFrontLip = makeMesh(
        'lid_front_overhang',
        makeRoundedBox(L.lidW * 0.94, 0.048 * S, 0.026 * S, 0.010 * S, 2, 2.4),
        matCanvasDark
    );
    lidFrontLip.position.set(0, -0.008 * S, L.lidD * 0.96);
    lidOffset.add(lidFrontLip);

    const lidGrabHandle = makeMesh(
        'lid_grab_handle',
        makeTaperedTube([
            [-0.045 * S, L.lidH * 0.72, L.lidD * 0.24],
            [0, L.lidH * 0.72 + 0.036 * S, L.lidD * 0.20],
            [0.045 * S, L.lidH * 0.72, L.lidD * 0.24]
        ], 0.010 * S, 10, 6),
        matLeather
    );
    lidOffset.add(lidGrabHandle);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const lashTab = makeMesh(
            `lid_lash_tab_${tag}`,
            makeRoundedBox(0.030 * S, 0.016 * S, 0.034 * S, 0.005 * S, 2, 2.3),
            matLeather
        );
        lashTab.position.set(sgn * L.lidW * 0.28, L.lidH * 0.74, L.lidD * 0.56);
        const lashRivet = makeMesh(
            `lid_lash_rivet_${tag}`,
            makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.005 * S], [0, 0.006 * S]], 8),
            matBrass
        );
        lashRivet.position.set(sgn * L.lidW * 0.28, L.lidH * 0.80, L.lidD * 0.56);
        lidOffset.add(lashTab, lashRivet);
    }

    // ---- 5. Asymmetric Narrative Camping Gear Cluster ----
    if (hasCampingGear) {
        const rollY = L.frameTopY + L.rRoll * 0.62;
        const rollZ = 0.028 * S;
        const bedrollGeo = makeLatheProfile([
            [0, -L.rollLen * 0.5],
            [L.rRoll * 0.82, -L.rollLen * 0.5],
            [L.rRoll, -L.rollLen * 0.44],
            [L.rRoll * 0.96, 0],
            [L.rRoll, L.rollLen * 0.44],
            [L.rRoll * 0.82, L.rollLen * 0.5],
            [0, L.rollLen * 0.5]
        ], 16);
        const bedrollMesh = markNamedPart(makeMesh('gear_bedroll', bedrollGeo, matBedroll));
        bedrollMesh.rotation.z = Math.PI * 0.5;
        bedrollMesh.position.set(0, rollY, rollZ);
        packSwayPivot.add(bedrollMesh);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const rollStrap = makeMesh(
                `bedroll_strap_${tag}`,
                makeLatheProfile([
                    [0, -0.012 * S], [L.rRoll * 1.07, -0.012 * S],
                    [L.rRoll * 1.07, 0.012 * S], [0, 0.012 * S]
                ], 14),
                matLeather
            );
            rollStrap.rotation.z = Math.PI * 0.5;
            rollStrap.position.set(sgn * L.rollLen * 0.28, rollY, rollZ);
            const rollBuckle = makeMesh(
                `bedroll_buckle_${tag}`,
                makeRoundedBox(0.026 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.3),
                matBrass
            );
            rollBuckle.position.set(sgn * L.rollLen * 0.28, rollY + L.rRoll * 0.32, rollZ + L.rRoll * 0.98);
            packSwayPivot.add(rollStrap, rollBuckle);
        }

        // Right-side (+X) enameled trail canteen clipped to frame
        const canteenGrp = makeGroup('gear_canteen_grp');
        canteenGrp.position.set(halfFW + 0.044 * S, L.bodyCenterY + 0.06 * S, 0.042 * S);
        canteenGrp.rotation.z = -0.10;
        const canteenBody = markNamedPart(makeMesh(
            'gear_canteen_body',
            makeLatheProfile([
                [0, -0.058 * S], [L.rCanteen * 0.85, -0.058 * S],
                [L.rCanteen, -0.036 * S], [L.rCanteen, 0.032 * S],
                [L.rCanteen * 0.42, 0.056 * S], [L.rCanteen * 0.36, 0.072 * S],
                [0, 0.072 * S]
            ], 14, [0.76, 1.0, 1.0]),
            matCanteen
        ));
        const canteenCap = makeMesh(
            'gear_canteen_cap',
            makeLatheProfile([
                [0, 0.068 * S], [L.rCanteen * 0.44, 0.068 * S],
                [L.rCanteen * 0.44, 0.090 * S], [0, 0.090 * S]
            ], 12),
            matBrass
        );
        const canteenHook = makeMesh(
            'gear_canteen_clip',
            makeRoundedBox(0.032 * S, 0.020 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matBrass
        );
        canteenHook.position.set(-0.022 * S, 0.072 * S, -0.012 * S);
        canteenGrp.add(canteenBody, canteenCap, canteenHook);
        packSwayPivot.add(canteenGrp);

        // Left-side (-X) telescoping trekking pole lashed along frame
        const poleGrp = makeGroup('gear_trek_pole_grp');
        poleGrp.position.set(-halfFW - 0.032 * S, L.bodyCenterY + 0.02 * S, 0.026 * S);
        poleGrp.rotation.z = 0.09;
        const poleShaft = markNamedPart(makeMesh(
            'gear_trek_pole_shaft',
            makeTaperedTube([[0, -0.22 * S, 0], [0, 0.24 * S, 0]], [L.rPole * 0.65, L.rPole], 10, 8),
            matFrame
        ));
        const poleGrip = makeMesh(
            'gear_trek_pole_grip',
            makeLatheProfile([
                [0, 0.17 * S], [L.rPole * 1.85, 0.17 * S],
                [L.rPole * 2.0, 0.25 * S], [L.rPole * 1.6, 0.275 * S], [0, 0.275 * S]
            ], 10),
            matLeather
        );
        const poleBasket = makeMesh(
            'gear_trek_pole_basket',
            makeLatheProfile([
                [0, -0.195 * S], [L.rPole * 3.1, -0.195 * S],
                [L.rPole * 3.1, -0.183 * S], [0, -0.183 * S]
            ], 12),
            matCanvasDark
        );
        const poleTie = makeMesh(
            'gear_trek_pole_tie',
            makeRoundedBox(0.036 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.3),
            matLeather
        );
        poleTie.position.set(0.016 * S, 0.06 * S, -0.008 * S);
        poleGrp.add(poleShaft, poleGrip, poleBasket, poleTie);
        packSwayPivot.add(poleGrp);

        // Lower-right hanging camp lantern (localized night emissive focal accent)
        const lanternGrp = makeGroup('gear_camp_lantern_grp');
        lanternGrp.position.set(L.bodyW * 0.36, L.bodyBotY - 0.024 * S, L.bodyCenterZ + L.bodyD * 0.42);
        lanternGrp.rotation.x = 0.08;
        lanternGrp.rotation.z = -0.12;
        const lanternBase = makeMesh(
            'gear_lantern_base',
            makeLatheProfile([
                [0, -0.052 * S], [L.rLantern * 1.05, -0.052 * S],
                [L.rLantern * 1.12, -0.032 * S], [0, -0.032 * S]
            ], 12),
            matBrass
        );
        const lanternCap = makeMesh(
            'gear_lantern_cap',
            makeLatheProfile([
                [0, 0.024 * S], [L.rLantern * 1.16, 0.024 * S],
                [L.rLantern * 0.62, 0.044 * S], [0, 0.048 * S]
            ], 12),
            matBrass
        );
        const lanternCore = makeMesh(
            'gear_lantern_core',
            makeLatheProfile([
                [0, -0.026 * S], [L.rLantern * 0.42, -0.014 * S],
                [L.rLantern * 0.34, 0.012 * S], [0, 0.020 * S]
            ], 10),
            matGlow,
            false
        );
        const lanternGlass = markNamedPart(makeMesh(
            'gear_lantern_glass',
            makeLatheProfile([
                [0, -0.032 * S], [L.rLantern * 0.88, -0.032 * S],
                [L.rLantern * 0.94, -0.004 * S], [L.rLantern * 0.86, 0.024 * S], [0, 0.024 * S]
            ], 12),
            matGlass,
            false
        ));
        const lanternBail = makeMesh(
            'gear_lantern_bail',
            makeTaperedTube([
                [-L.rLantern * 0.4, 0.044 * S, 0],
                [0, 0.078 * S, -0.010 * S],
                [L.rLantern * 0.4, 0.044 * S, 0]
            ], 0.0045 * S, 8, 6),
            matBrass
        );
        lanternGrp.add(lanternBase, lanternCap, lanternCore, lanternGlass, lanternBail);
        packSwayPivot.add(lanternGrp);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bodyTopY - 0.035 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.lidD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_pack_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ],
        halfExtents: [L.bodyW * 0.62, L.frameH * 0.54, L.bodyD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_lid',
        type: 'box',
        parentNode: lidOffset,
        center: [0, L.lidH * 0.45, L.lidD * 0.48],
        halfExtents: [L.lidW * 0.52, L.lidH * 0.55, L.lidD * 0.52],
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