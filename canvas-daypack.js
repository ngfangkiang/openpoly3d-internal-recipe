// Asset: canvas_daypack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Sculpted waxed-canvas daypack with conformed harness, recessed interior mouth, hinged buckle flap & camp gear.

export const meta = {
    id: 'canvas_daypack',
    name: 'Canvas Daypack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'gear_storage'],
    sceneTags: ['backpack', 'daypack', 'canvas', 'wearable', 'outdoor', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_ranger', options: ['olive_ranger', 'ochre_trail', 'slate_commuter'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasBedrollAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Field Pack',
            values: { colorway: 'olive_ranger', strapMode: 'worn', pauldronsTier: 1, openAmount: 0.0, hasBedrollAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Commuter',
            values: { colorway: 'slate_commuter', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasBedrollAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Expedition',
            values: { colorway: 'ochre_trail', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.0, hasBedrollAndLantern: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Camp Open',
            values: { colorway: 'olive_ranger', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.75, hasBedrollAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stowed Trail Pack',
            values: { colorway: 'ochre_trail', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.25, hasBedrollAndLantern: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['explorer_canteen_belt', 'ranger_canvas_hood', 'brass_camp_lantern', 'adventurer_bedroll_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_ranger', 'ochre_trail', 'slate_commuter'], 'olive_ranger');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasBedrollAndLantern = options.hasBedrollAndLantern !== undefined ? Boolean(options.hasBedrollAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasBedrollAndLantern, nightMode, scale: S });

    const PALETTES = {
        olive_ranger: {
            canvas: '#4E6B4A',
            liner: '#344732',
            leather: '#6E4226',
            bedroll: '#B84A39',
            enamel: '#E8DFCA',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        ochre_trail: {
            canvas: '#C28B42',
            liner: '#7E5724',
            leather: '#5A3620',
            bedroll: '#3B6E5C',
            enamel: '#F2E7D2',
            brass: '#D8A852',
            glow: '#FF9E2C'
        },
        slate_commuter: {
            canvas: '#4C5968',
            liner: '#2F3842',
            leather: '#4B3426',
            bedroll: '#5B7C99',
            enamel: '#DCE4EC',
            brass: '#B8C4D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const backClear = Math.max(0.022, clr.backClearZ ?? 0.024) * S;
    const bodyW = 0.34 * S;
    const bodyH = 0.42 * S;
    const bodyD = 0.19 * S;
    const padD = 0.026 * S;
    const padCenterZ = Math.max(backClear * 0.5, padD * 0.5 + 0.004 * S);
    const padFrontZ = padCenterZ + padD * 0.5;
    const swayY = 0.14 * S;
    const swayZ = padFrontZ + 0.012 * S;
    const bodyCenterY = -0.15 * S;
    const bodyCenterZ = bodyD * 0.5 + 0.012 * S;
    const bodyTopY = bodyCenterY + bodyH * 0.5;
    const bodyBotY = bodyCenterY - bodyH * 0.5;

    const L = strictLayout({
        S,
        bodyW,
        bodyH,
        bodyD,
        padD,
        padCenterZ,
        padFrontZ,
        swayY,
        swayZ,
        bodyCenterY,
        bodyCenterZ,
        bodyTopY,
        bodyBotY,
        baseH: 0.082 * S,
        pocketW: 0.24 * S,
        pocketH: 0.17 * S,
        pocketD: 0.068 * S,
        flapHingeY: bodyTopY + 0.006 * S,
        flapHingeZ: 0.018 * S,
        flapW: bodyW * 0.96,
        flapThick: 0.024 * S,
        strapSpanX: Math.min(bodyW * 0.36, (clr.scapulaHalfW ?? 0.13) * S * 0.92),
        rCanteen: 0.042 * S,
        canteenH: 0.165 * S,
        rBedroll: 0.056 * S,
        bedrollLen: bodyW * 1.04,
        rLantern: 0.036 * S,
        lanternH: 0.115 * S,
        rMug: 0.032 * S,
        rRivet: 0.009 * S,
        openRad: -openAmount * (88 * Math.PI / 180)
    });

    const matCanvas = makeMat('mat_canvas_main', 'primary_surface', {
        color: pal.canvas, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_canvas_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_leather_trim', 'cloth_accent', {
        color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matBedroll = makeMat('mat_bedroll_wool', 'cloth_accent', {
        color: pal.bedroll, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEnamel = makeMat('mat_canteen_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.36, metalness: 0.14
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matParchment = makeMat('mat_trail_map', 'secondary_trim', {
        color: '#EFE2C6', roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });

    const patchDecalMat = makeCanvasDecal('mat_trail_patch_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3A2E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#F4E8CF';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.58, cy + rad * 0.28);
        ctx.lineTo(cx - rad * 0.12, cy - rad * 0.36);
        ctx.lineTo(cx + rad * 0.18, cy + rad * 0.04);
        ctx.lineTo(cx + rad * 0.36, cy - rad * 0.22);
        ctx.lineTo(cx + rad * 0.62, cy + rad * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx + rad * 0.22, cy - rad * 0.42, rad * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F4E8CF';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRAIL 05', cx, cy + rad * 0.54, rad * 1.15);
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_ranger;
        if (matByName.mat_canvas_main) matByName.mat_canvas_main.color.set(p.canvas);
        if (matByName.mat_canvas_liner) matByName.mat_canvas_liner.color.set(p.liner);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.leather);
        if (matByName.mat_bedroll_wool) matByName.mat_bedroll_wool.color.set(p.bedroll);
        if (matByName.mat_canteen_enamel) matByName.mat_canteen_enamel.color.set(p.enamel);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Stationary Back Harness & Ergonomic Pad on animGroup ----
    const harnessGroup = markNamedPart(makeGroup('back_harness_group'));
    animGroup.add(harnessGroup);

    const backPad = markNamedPart(makeMesh(
        'back_ergo_pad',
        makeRoundedBox(L.bodyW * 0.88, L.bodyH * 0.86, L.padD, 0.011 * S, 2, 2.4),
        matLiner
    ));
    backPad.position.set(0, L.swayY + L.bodyCenterY + 0.01 * S, L.padCenterZ);
    harnessGroup.add(backPad);

    const lumbarCushion = makeMesh(
        'back_lumbar_cushion',
        makeRoundedBox(L.bodyW * 0.76, 0.095 * S, 0.018 * S, 0.008 * S, 2, 2.5),
        matLeather
    );
    lumbarCushion.position.set(0, L.swayY + L.bodyBotY + 0.075 * S, L.padCenterZ - 0.008 * S);
    harnessGroup.add(lumbarCushion);

    const shoulderYoke = makeMesh(
        'back_shoulder_yoke',
        makeRoundedBox(L.bodyW * 0.78, 0.068 * S, 0.020 * S, 0.008 * S, 2, 2.4),
        matLeather
    );
    shoulderYoke.position.set(0, L.swayY + 0.018 * S, L.padCenterZ + 0.004 * S);
    harnessGroup.add(shoulderYoke);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const anchorX = sgn * L.strapSpanX;
        const startAnchor = [anchorX, L.swayY + 0.015 * S, L.padCenterZ + 0.004 * S];
        const endAnchor = [sgn * (L.strapSpanX + 0.028 * S), L.swayY + L.bodyBotY + 0.055 * S, L.padCenterZ + 0.004 * S];

        const dRing = makeMesh(
            `harness_dring_${tag}`,
            makeRoundedBox(0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matBrass
        );
        dRing.position.set(anchorX, L.swayY + 0.026 * S, L.padCenterZ - 0.002 * S);
        harnessGroup.add(dRing);

        const lowerTab = makeMesh(
            `harness_lower_tab_${tag}`,
            makeRoundedBox(0.044 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matLeather
        );
        lowerTab.position.set(endAnchor[0], endAnchor[1], L.padCenterZ + 0.008 * S);
        harnessGroup.add(lowerTab);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.011 * S,
                clearance: 0.014 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matLeather));
            harnessGroup.add(strapMesh);

            const buckle = makeMesh(
                `shoulder_buckle_${tag}`,
                makeRoundedBox(0.048 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3),
                matBrass
            );
            buckle.position.set(endAnchor[0], endAnchor[1] + 0.036 * S, endAnchor[2] - 0.028 * S);
            harnessGroup.add(buckle);
        } else {
            const stowedLoop = makeMesh(
                `stowed_strap_${tag}`,
                makeTaperedTube(
                    [
                        [anchorX, L.swayY + 0.012 * S, L.padCenterZ - 0.004 * S],
                        [anchorX * 1.04, L.swayY - 0.14 * S, L.padCenterZ - 0.016 * S],
                        [endAnchor[0], endAnchor[1], L.padCenterZ - 0.002 * S]
                    ],
                    [0.019 * S, 0.020 * S, 0.017 * S],
                    lodSeg(12, 8),
                    lodSeg(8, 6),
                    { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] }
                ),
                matLeather
            );
            harnessGroup.add(stowedLoop);
        }
    }

    // ---- 2. Main Pack Body under pack_sway_pivot ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const packBody = markNamedPart(makeMesh(
        'pack_canvas_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 3, 2.45, 0.91),
        matCanvas
    ));
    packBody.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(packBody);

    const leatherBase = markNamedPart(makeMesh(
        'pack_leather_base',
        makeRoundedBox(L.bodyW + 0.016 * S, L.baseH, L.bodyD + 0.016 * S, 0.026 * S, 2, 2.4),
        matLeather
    ));
    leatherBase.position.set(0, L.bodyBotY + L.baseH * 0.44, L.bodyCenterZ);
    packSwayPivot.add(leatherBase);

    // Recessed Top Mouth Cavity & Interior Map Roll (Zero Blind-Sealed Door)
    const mouthCavity = markNamedPart(makeMesh(
        'pack_top_mouth',
        makeRecessedPanel(L.bodyW * 0.80, 0.055 * S, L.bodyD * 0.74, 0.022 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }),
        matLiner
    ));
    mouthCavity.position.set(0, L.bodyTopY - 0.016 * S, L.bodyCenterZ);
    packSwayPivot.add(mouthCavity);

    const drawCordRing = makeMesh(
        'pack_drawcord_collar',
        makeLatheProfile([
            [0, 0],
            [L.bodyW * 0.34, 0],
            [L.bodyW * 0.36, 0.016 * S],
            [L.bodyW * 0.30, 0.024 * S],
            [0, 0.024 * S]
        ], lodSeg(18, 12), [1.0, 1.0, 0.56]),
        matCanvas
    );
    drawCordRing.position.set(0, L.bodyTopY - 0.018 * S, L.bodyCenterZ);
    packSwayPivot.add(drawCordRing);

    const mapRoll = makeMesh(
        'interior_rolled_map',
        makeLatheProfile([
            [0, -0.075 * S],
            [0.024 * S, -0.075 * S],
            [0.026 * S, 0.075 * S],
            [0, 0.075 * S]
        ], lodSeg(12, 8)),
        matParchment
    );
    mapRoll.rotation.set(0.18, 0.22, Math.PI * 0.46);
    mapRoll.position.set(-0.04 * S, L.bodyTopY - 0.006 * S, L.bodyCenterZ + 0.006 * S);
    packSwayPivot.add(mapRoll);

    // Top Leather Grab Handle
    const grabHandle = markNamedPart(makeMesh(
        'top_grab_handle',
        makeTaperedTube(
            [
                [-0.068 * S, L.bodyTopY - 0.006 * S, 0.020 * S],
                [-0.056 * S, L.bodyTopY + 0.052 * S, 0.016 * S],
                [0, L.bodyTopY + 0.068 * S, 0.014 * S],
                [0.056 * S, L.bodyTopY + 0.052 * S, 0.016 * S],
                [0.068 * S, L.bodyTopY - 0.006 * S, 0.020 * S]
            ],
            [0.012 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.012 * S],
            lodSeg(14, 10),
            lodSeg(8, 6),
            { profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] }
        ),
        matLeather
    ));
    packSwayPivot.add(grabHandle);

    // ---- 3. Front Bellows Pocket, Lash Tab, Trail Patch Decal & Twin Buckle Straps ----
    const frontPocket = markNamedPart(makeMesh(
        'front_bellows_pocket',
        makeRoundedBox(L.pocketW, L.pocketH, L.pocketD, 0.018 * S, 2, 2.4),
        matCanvas
    ));
    frontPocket.position.set(0, L.bodyBotY + L.baseH + L.pocketH * 0.46, L.bodyCenterZ + L.bodyD * 0.5 + L.pocketD * 0.32);
    packSwayPivot.add(frontPocket);

    const pocketFlap = makeMesh(
        'front_pocket_flap',
        makeRoundedBox(L.pocketW + 0.012 * S, 0.044 * S, L.pocketD + 0.012 * S, 0.012 * S, 2, 2.35),
        matLiner
    );
    pocketFlap.position.set(0, frontPocket.position.y + L.pocketH * 0.42, frontPocket.position.z + 0.005 * S);
    packSwayPivot.add(pocketFlap);

    const lashDiamond = makeMesh(
        'front_lash_tab',
        makeRoundedBox(0.042 * S, 0.042 * S, 0.012 * S, 0.006 * S, 2, 2.3),
        matLeather
    );
    lashDiamond.rotation.z = Math.PI * 0.25;
    lashDiamond.position.set(0.056 * S, frontPocket.position.y + 0.008 * S, frontPocket.position.z + L.pocketD * 0.5 + 0.004 * S);
    packSwayPivot.add(lashDiamond);

    mountSurfaceDecal('trail_patch_decal', frontPocket, patchDecalMat, [0.072 * S, 0.072 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        offsetUV: [-0.048 * S, -0.006 * S],
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sx = sgn * (L.bodyW * 0.25);
        const strapFrontZ = L.bodyCenterZ + L.bodyD * 0.5 + 0.008 * S;

        const lowerStrap = makeMesh(
            `front_cinch_strap_${tag}`,
            makeRoundedBox(0.028 * S, L.bodyH * 0.58, 0.012 * S, 0.004 * S, 2, 2.3),
            matLeather
        );
        lowerStrap.position.set(sx, L.bodyCenterY - 0.02 * S, strapFrontZ);
        packSwayPivot.add(lowerStrap);

        const frontBuckle = makeMesh(
            `front_roller_buckle_${tag}`,
            makeRoundedBox(0.038 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matBrass
        );
        frontBuckle.position.set(sx, L.bodyTopY - 0.145 * S, strapFrontZ + 0.008 * S);
        packSwayPivot.add(frontBuckle);

        const pocketSnap = makeMesh(
            `pocket_snap_${tag}`,
            makeLatheProfile([[0, 0], [L.rRivet * 1.15, 0], [L.rRivet * 1.15, 0.007 * S], [L.rRivet * 0.7, 0.011 * S], [0, 0.011 * S]], lodSeg(10, 8)),
            matBrass
        );
        pocketSnap.rotation.x = Math.PI * 0.5;
        pocketSnap.position.set(sgn * (L.pocketW * 0.32), pocketFlap.position.y - 0.008 * S, pocketFlap.position.z + (L.pocketD + 0.012 * S) * 0.5);
        packSwayPivot.add(pocketSnap);

        const cornerRivet = makeMesh(
            `base_corner_rivet_${tag}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.006 * S], [0, 0.009 * S]], lodSeg(8, 6)),
            matBrass
        );
        cornerRivet.rotation.x = Math.PI * 0.5;
        cornerRivet.position.set(sgn * (L.bodyW * 0.40), L.bodyBotY + L.baseH * 0.65, L.bodyCenterZ + (L.bodyD + 0.016 * S) * 0.5);
        packSwayPivot.add(cornerRivet);
    }

    // ---- 4. Articulated Top Flap Lid (Zeroed flap_lid_pivot -> flap_lid_offset) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [L.openRad, 0, 0]);

    const flapTopCrown = markNamedPart(makeMesh(
        'flap_top_crown',
        makeRoundedBox(L.flapW, L.flapThick, L.bodyD + 0.026 * S, 0.014 * S, 2, 2.45),
        matCanvas
    ));
    flapTopCrown.position.set(0, 0.014 * S, L.bodyD * 0.5 + 0.002 * S);
    flapLidOffset.add(flapTopCrown);

    const flapFrontApron = markNamedPart(makeMesh(
        'flap_front_apron',
        makeRoundedBox(L.flapW * 0.98, 0.135 * S, L.flapThick, 0.012 * S, 2, 2.45),
        matCanvas
    ));
    flapFrontApron.rotation.x = 0.08;
    flapFrontApron.position.set(0, -0.052 * S, L.bodyD + 0.014 * S);
    flapLidOffset.add(flapFrontApron);

    const flapRimTrim = makeMesh(
        'flap_leather_piping',
        makeRoundedBox(L.flapW + 0.008 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.3),
        matLeather
    );
    flapRimTrim.position.set(0, -0.114 * S, L.bodyD + 0.021 * S);
    flapLidOffset.add(flapRimTrim);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sx = sgn * (L.bodyW * 0.25);

        const flapStrapTop = makeMesh(
            `flap_strap_top_${tag}`,
            makeRoundedBox(0.028 * S, 0.012 * S, L.bodyD + 0.024 * S, 0.004 * S, 2, 2.3),
            matLeather
        );
        flapStrapTop.position.set(sx, 0.028 * S, L.bodyD * 0.5 + 0.006 * S);
        flapLidOffset.add(flapStrapTop);

        const flapStrapFront = makeMesh(
            `flap_strap_front_${tag}`,
            makeRoundedBox(0.028 * S, 0.155 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matLeather
        );
        flapStrapFront.rotation.x = 0.08;
        flapStrapFront.position.set(sx, -0.058 * S, L.bodyD + 0.026 * S);
        flapLidOffset.add(flapStrapFront);

        const flapRivet = makeMesh(
            `flap_brass_rivet_${tag}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.006 * S], [0, 0.009 * S]], lodSeg(8, 6)),
            matBrass
        );
        flapRivet.position.set(sx, 0.032 * S, 0.032 * S);
        flapLidOffset.add(flapRivet);
    }

    // ---- 5. Left-Side Gusseted Sleeve & Trail Canteen (-X) ----
    const sidePocketL = markNamedPart(makeMesh(
        'side_canteen_sleeve',
        makeRoundedBox(0.068 * S, 0.155 * S, 0.105 * S, 0.018 * S, 2, 2.4),
        matLiner
    ));
    sidePocketL.position.set(-L.bodyW * 0.5 - 0.020 * S, L.bodyBotY + L.baseH + 0.068 * S, L.bodyCenterZ);
    packSwayPivot.add(sidePocketL);

    const canteenBody = markNamedPart(makeMesh(
        'side_trail_canteen',
        makeLatheProfile([
            [0, 0],
            [L.rCanteen * 0.92, 0],
            [L.rCanteen, 0.015 * S],
            [L.rCanteen, L.canteenH * 0.72],
            [L.rCanteen * 0.52, L.canteenH * 0.88],
            [L.rCanteen * 0.52, L.canteenH],
            [0, L.canteenH]
        ], lodSeg(14, 10)),
        matEnamel
    ));
    canteenBody.position.set(-L.bodyW * 0.5 - 0.028 * S, L.bodyBotY + L.baseH + 0.015 * S, L.bodyCenterZ);
    packSwayPivot.add(canteenBody);

    const canteenCap = makeMesh(
        'canteen_brass_cap',
        makeLatheProfile([
            [0, 0],
            [L.rCanteen * 0.58, 0],
            [L.rCanteen * 0.58, 0.024 * S],
            [L.rCanteen * 0.45, 0.030 * S],
            [0, 0.030 * S]
        ], lodSeg(12, 8)),
        matBrass
    );
    canteenCap.position.set(canteenBody.position.x, canteenBody.position.y + L.canteenH - 0.004 * S, canteenBody.position.z);
    packSwayPivot.add(canteenCap);

    // ---- 6. Asymmetric Narrative Gear Cluster (Bedroll + Side Brass Lantern + Enamel Mug) ----
    if (hasBedrollAndLantern) {
        const bedrollY = L.bodyBotY - L.rBedroll * 0.72;
        const bedrollMesh = markNamedPart(makeMesh(
            'bottom_lashed_bedroll',
            makeLatheProfile([
                [0, -L.bedrollLen * 0.5],
                [L.rBedroll * 0.88, -L.bedrollLen * 0.5],
                [L.rBedroll, -L.bedrollLen * 0.44],
                [L.rBedroll * 0.97, 0],
                [L.rBedroll, L.bedrollLen * 0.44],
                [L.rBedroll * 0.88, L.bedrollLen * 0.5],
                [0, L.bedrollLen * 0.5]
            ], lodSeg(16, 12)),
            matBedroll
        ));
        bedrollMesh.rotation.z = Math.PI * 0.5;
        bedrollMesh.position.set(0, bedrollY, L.bodyCenterZ);
        packSwayPivot.add(bedrollMesh);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const bx = sgn * (L.bodyW * 0.27);
            const lashRing = makeMesh(
                `bedroll_lash_strap_${tag}`,
                makeLatheProfile([
                    [0, -0.014 * S],
                    [L.rBedroll + 0.009 * S, -0.014 * S],
                    [L.rBedroll + 0.009 * S, 0.014 * S],
                    [0, 0.014 * S]
                ], lodSeg(14, 10)),
                matLeather
            );
            lashRing.rotation.z = Math.PI * 0.5;
            lashRing.position.set(bx, bedrollY, L.bodyCenterZ);
            packSwayPivot.add(lashRing);

            makeStrutBetween(
                `bedroll_hanger_${tag}`,
                [bx, L.bodyBotY + 0.016 * S, L.bodyCenterZ],
                [bx, bedrollY + L.rBedroll * 0.7, L.bodyCenterZ],
                0.012 * S,
                matLeather,
                { embed: 0.010 * S, parent: packSwayPivot }
            );
        }

        // Right-Side Asymmetric Brass Camp Lantern (+X)
        const lanX = L.bodyW * 0.5 + L.rLantern * 0.95;
        const lanY = L.bodyCenterY + 0.035 * S;
        const lanZ = L.bodyCenterZ + 0.012 * S;

        makeStrutBetween(
            'lantern_mount_hook',
            [L.bodyW * 0.5 - 0.012 * S, lanY + L.lanternH * 0.58, lanZ],
            [lanX, lanY + L.lanternH * 0.52, lanZ],
            0.008 * S,
            matBrass,
            { embed: 0.010 * S, parent: packSwayPivot }
        );

        const lanternGroup = markNamedPart(makeGroup('side_camp_lantern'));
        lanternGroup.position.set(lanX, lanY, lanZ);
        lanternGroup.rotation.z = -0.06;
        packSwayPivot.add(lanternGroup);

        const lanBase = makeMesh(
            'lantern_brass_base',
            makeLatheProfile([
                [0, -L.lanternH * 0.5],
                [L.rLantern * 1.08, -L.lanternH * 0.5],
                [L.rLantern * 1.12, -L.lanternH * 0.34],
                [L.rLantern * 0.88, -L.lanternH * 0.24],
                [0, -L.lanternH * 0.24]
            ], lodSeg(12, 8)),
            matBrass
        );
        const lanCap = makeMesh(
            'lantern_brass_cap',
            makeLatheProfile([
                [0, L.lanternH * 0.24],
                [L.rLantern * 1.05, L.lanternH * 0.24],
                [L.rLantern * 0.72, L.lanternH * 0.44],
                [L.rLantern * 0.30, L.lanternH * 0.52],
                [0, L.lanternH * 0.52]
            ], lodSeg(12, 8)),
            matBrass
        );
        const lanCore = makeMesh(
            'lantern_emissive_core',
            makeLatheProfile([
                [0, -L.lanternH * 0.18],
                [L.rLantern * 0.42, -L.lanternH * 0.14],
                [L.rLantern * 0.46, 0.02 * S],
                [L.rLantern * 0.22, L.lanternH * 0.18],
                [0, L.lanternH * 0.20]
            ], lodSeg(10, 8)),
            matGlow,
            false
        );
        const lanGlass = makeMesh(
            'lantern_glass_globe',
            makeLatheProfile([
                [0, -L.lanternH * 0.24],
                [L.rLantern * 0.84, -L.lanternH * 0.22],
                [L.rLantern * 0.92, 0],
                [L.rLantern * 0.82, L.lanternH * 0.24],
                [0, L.lanternH * 0.25]
            ], lodSeg(12, 8)),
            matGlass,
            false
        );
        lanternGroup.add(lanBase, lanCap, lanCore, lanGlass);

        // Asymmetric Clipped Enamel Camp Mug on lower right (+X)
        const mugX = L.bodyW * 0.5 + L.rMug * 0.82;
        const mugY = L.bodyBotY + L.baseH + 0.018 * S;
        const mugZ = L.bodyCenterZ - 0.024 * S;
        makeStrutBetween(
            'mug_carabiner_clip',
            [L.bodyW * 0.5 - 0.010 * S, mugY + 0.036 * S, mugZ],
            [mugX, mugY + 0.028 * S, mugZ],
            0.006 * S,
            matBrass,
            { embed: 0.008 * S, parent: packSwayPivot }
        );
        const enamelMug = markNamedPart(makeMesh(
            'side_enamel_mug',
            makeLatheProfile([
                [0, -0.032 * S],
                [L.rMug, -0.032 * S],
                [L.rMug * 1.04, 0.032 * S],
                [L.rMug * 0.86, 0.032 * S],
                [L.rMug * 0.82, -0.022 * S],
                [0, -0.022 * S]
            ], lodSeg(12, 8)),
            matEnamel
        ));
        enamelMug.position.set(mugX, mugY, mugZ);
        enamelMug.rotation.set(0.14, 0.28, -0.22);
        packSwayPivot.add(enamelMug);
    }

    // ---- 7. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bodyTopY - 0.012 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', flapLidOffset, [0, 0.032 * S, L.bodyD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ + 0.015 * S],
        halfExtents: [L.bodyW * 0.54, L.bodyH * 0.52, (L.bodyD + L.pocketD) * 0.52],
        layer: 'equipment'
    });

    if (hasBedrollAndLantern) {
        addCollider({
            name: 'col_pack_bedroll',
            type: 'capsule',
            parentNode: packSwayPivot,
            center: [0, L.bodyBotY - L.rBedroll * 0.72, L.bodyCenterZ],
            radius: L.rBedroll * 1.05,
            height: L.bedrollLen,
            axis: 'x',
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