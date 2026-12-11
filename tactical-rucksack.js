// Asset: tactical_rucksack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_rucksack',
    name: 'Tactical Field Rucksack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_lid', 'tactical_storage'],
    sceneTags: ['backpack', 'rucksack', 'tactical', 'military', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_coyote', 'urban_stealth'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Pack', values: { colorway: 'ranger_olive', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.0, hasSideGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Recon Pack', values: { colorway: 'urban_stealth', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasSideGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Expedition Rig', values: { colorway: 'desert_coyote', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.0, hasSideGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open', values: { colorway: 'urban_stealth', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.6, hasSideGear: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Stowed Load', values: { colorway: 'desert_coyote', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.2, hasSideGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'field_canteen_pouch', 'ranger_field_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_coyote', 'urban_stealth'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasSideGear, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            canvas: '#4A5D3F', trim: '#5A3A22', rubber: '#33383E', hardware: '#B8A068',
            bedroll: '#6F7D5C', beacon: '#00E5FF', patchBg: '#2E3A28', patchInk: '#E6D3A3'
        },
        desert_coyote: {
            canvas: '#B59467', trim: '#6E4F32', rubber: '#453B32', hardware: '#4C525A',
            bedroll: '#8E734E', beacon: '#FF9E2C', patchBg: '#4E3B28', patchInk: '#FFF2D6'
        },
        urban_stealth: {
            canvas: '#3E4652', trim: '#292F38', rubber: '#22262C', hardware: '#9AA6B4',
            bedroll: '#525C6A', beacon: '#FF3B6B', patchBg: '#1E232B', patchInk: '#D8E2EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const packW = 0.34 * S;
    const packH = 0.44 * S;
    const packD = 0.21 * S;
    const padThick = Math.max(0.026 * S, (clr.backClearZ || 0.022) * S);
    const swayPivotY = 0.14 * S;
    const packCenterY = -0.14 * S;
    const packCenterZ = packD * 0.5 + 0.010 * S;
    const L = strictLayout({
        S,
        packW,
        packH,
        packD,
        padW: 0.29 * S,
        padH: 0.38 * S,
        padThick,
        swayPivotY,
        packCenterY,
        packCenterZ,
        wallBorder: 0.026 * S,
        cavityDepth: 0.11 * S,
        bootH: 0.075 * S,
        lidW: packW + 0.026 * S,
        lidH: 0.088 * S,
        lidD: packD + 0.036 * S,
        lidHingeY: packCenterY + packH * 0.5 + 0.008 * S,
        lidHingeZ: 0.016 * S,
        pouchW: 0.23 * S,
        pouchH: 0.16 * S,
        pouchD: 0.072 * S,
        strapX: Math.min(0.135 * S, (clr.torsoHalfW || 0.18) * 0.68 * S),
        strapTopY: 0.16 * S,
        strapBotY: -0.15 * S,
        rRoll: 0.056 * S,
        rollLen: 0.36 * S,
        rCanteen: 0.044 * S,
        rBeacon: 0.011 * S,
        rAntenna: 0.007 * S,
        hasSideGear
    });

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_pack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.62, metalness: 0.03, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_pack_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBedroll = makeMat('mat_bedroll_cloth', 'cloth_accent', {
        color: pal.bedroll, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.12,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.52);
        ctx.lineTo(w * 0.34, h * 0.24);
        ctx.lineTo(w * 0.46, h * 0.52);
        ctx.lineTo(w * 0.34, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.32)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-07', w * 0.68, h * 0.44, w * 0.42);
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.fillText('FIELD RECON', w * 0.50, h * 0.76, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_pack_rubber) matByName.mat_pack_rubber.color.set(p.rubber);
        if (matByName.mat_pack_hardware) matByName.mat_pack_hardware.color.set(p.hardware);
        if (matByName.mat_bedroll_cloth) matByName.mat_bedroll_cloth.color.set(p.bedroll);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
            setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.55);
        }
    });

    // ---- 1. Back Harness Plate & Conformed Straps (on animGroup) ----
    const backPad = markNamedPart(makeMesh('ruck_back_pad', makeRoundedBox(L.padW, L.padH, L.padThick, 0.012 * S, 2, 2.4), matRubber));
    backPad.position.set(0, 0.0, L.padThick * 0.5);
    animGroup.add(backPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const shoulderCush = makeMesh(`ruck_shoulder_cushion_${tag}`, makeRoundedBox(0.095 * S, 0.12 * S, 0.018 * S, 0.008 * S, 2, 2.5), matTrim);
        shoulderCush.position.set(sgn * 0.082 * S, 0.095 * S, 0.008 * S);
        const lumbarCush = makeMesh(`ruck_lumbar_cushion_${tag}`, makeRoundedBox(0.105 * S, 0.10 * S, 0.020 * S, 0.008 * S, 2, 2.5), matTrim);
        lumbarCush.position.set(sgn * 0.078 * S, -0.11 * S, 0.009 * S);
        const topAnchor = makeMesh(`strap_anchor_top_${tag}`, makeRoundedBox(0.044 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4), matHardware);
        topAnchor.position.set(sgn * L.strapX, L.strapTopY, L.padThick * 0.65);
        const botAnchor = makeMesh(`strap_anchor_bot_${tag}`, makeRoundedBox(0.042 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4), matHardware);
        botAnchor.position.set(sgn * L.strapX, L.strapBotY, L.padThick * 0.65);
        animGroup.add(shoulderCush, lumbarCush, topAnchor, botAnchor);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapX, L.strapTopY, L.padThick * 0.55],
                [sgn * L.strapX, L.strapBotY, L.padThick * 0.55],
                { mode: 'over_shoulder', strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: true }
            );
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matTrim)));
        } else {
            const stowedLoop = makeMesh(
                `stowed_strap_${tag}`,
                makeTaperedTube(
                    [
                        [sgn * L.strapX, L.strapTopY, L.padThick * 0.4],
                        [sgn * (L.strapX - 0.018 * S), 0.06 * S, -0.006 * S],
                        [sgn * (L.strapX - 0.018 * S), -0.06 * S, -0.006 * S],
                        [sgn * L.strapX, L.strapBotY, L.padThick * 0.4]
                    ],
                    [0.018 * S, 0.018 * S, 0.018 * S, 0.018 * S],
                    10, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }
                ),
                matTrim
            );
            const stowBuckle = makeMesh(`stowed_buckle_${tag}`, makeRoundedBox(0.036 * S, 0.042 * S, 0.014 * S, 0.004 * S, 2, 2.4), matHardware);
            stowBuckle.position.set(sgn * (L.strapX - 0.018 * S), 0.0, -0.007 * S);
            animGroup.add(stowedLoop, stowBuckle);
        }
    }

    if (strapMode === 'worn') {
        const chestBand = makeMesh(
            'sternum_cross_strap',
            makeTorsoConformedStrap(
                clr,
                [-L.strapX, 0.03 * S, L.padThick * 0.55],
                [L.strapX, 0.03 * S, L.padThick * 0.55],
                { mode: 'cross_chest', strapWidth: 0.026 * S, strapThick: 0.009 * S, inBackMountSpace: true }
            ),
            matRubber
        );
        animGroup.add(chestBand);
    }

    // ---- 2. Main Pack Sway Pivot (Zeroed Rest Pose, strict -4 deg X cap) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.padThick], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainBody = markNamedPart(makeMesh(
        'ruck_main_body',
        makeRecessedPanel(L.packW, L.packH, L.packD, L.wallBorder, L.cavityDepth, 0.020 * S, { upAxis: '+y' }),
        matCanvas
    ));
    mainBody.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(mainBody);

    const innerCinchCollar = makeMesh(
        'ruck_inner_collar',
        makeRoundedBox(L.packW - L.wallBorder * 2.2, 0.055 * S, L.packD - L.wallBorder * 2.2, 0.012 * S, 2, 2.4),
        matBedroll
    );
    innerCinchCollar.position.set(0, L.packCenterY + L.packH * 0.5 - L.cavityDepth * 0.45, L.packCenterZ);
    packSwayPivot.add(innerCinchCollar);

    const innerSupplyPack = makeMesh(
        'ruck_inner_supply_kit',
        makeRoundedBox(L.packW * 0.56, 0.050 * S, L.packD * 0.46, 0.010 * S, 2, 2.4),
        matTrim
    );
    innerSupplyPack.position.set(-0.025 * S, L.packCenterY + L.packH * 0.5 - L.cavityDepth * 0.30, L.packCenterZ + 0.01 * S);
    innerSupplyPack.rotation.y = 0.14;
    packSwayPivot.add(innerSupplyPack);

    // Reinforced rubberized base boot (stepped proud to prevent Z-fighting)
    const baseBoot = markNamedPart(makeMesh(
        'ruck_base_boot',
        makeRoundedBox(L.packW + 0.018 * S, L.bootH, L.packD + 0.018 * S, 0.018 * S, 2, 2.4),
        matRubber
    ));
    baseBoot.position.set(0, L.packCenterY - L.packH * 0.5 + L.bootH * 0.44, L.packCenterZ);
    packSwayPivot.add(baseBoot);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const footPad = makeMesh(`ruck_base_foot_${tag}`, makeRoundedBox(0.075 * S, 0.018 * S, 0.12 * S, 0.006 * S, 2, 2.4), matHardware);
        footPad.position.set(sgn * (L.packW * 0.30), L.packCenterY - L.packH * 0.5 - 0.006 * S, L.packCenterZ);
        packSwayPivot.add(footPad);
    }

    // Top rear carry grab handle
    const grabHandle = markNamedPart(makeMesh(
        'ruck_grab_handle',
        makeTaperedTube(
            [
                [-0.070 * S, L.lidHingeY - 0.012 * S, L.lidHingeZ + 0.008 * S],
                [-0.048 * S, L.lidHingeY + 0.046 * S, L.lidHingeZ + 0.004 * S],
                [0.048 * S, L.lidHingeY + 0.046 * S, L.lidHingeZ + 0.004 * S],
                [0.070 * S, L.lidHingeY - 0.012 * S, L.lidHingeZ + 0.008 * S]
            ],
            [0.013 * S, 0.014 * S, 0.014 * S, 0.013 * S],
            12, 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1] }
        ),
        matTrim
    ));
    packSwayPivot.add(grabHandle);

    // Front Admin Zip Pouch + MOLLE Webbing + Velcro Morale Patch Decal
    const frontPouchZ = L.packCenterZ + L.packD * 0.5 + L.pouchD * 0.40;
    const frontPouchY = L.packCenterY - 0.065 * S;
    const frontPouch = markNamedPart(makeMesh(
        'ruck_front_pouch',
        makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.016 * S, 2, 2.5),
        matCanvas
    ));
    frontPouch.position.set(0, frontPouchY, frontPouchZ);
    packSwayPivot.add(frontPouch);

    const zipTrack = makeMesh('ruck_front_zip_track', makeRoundedBox(L.pouchW * 0.86, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4), matRubber);
    zipTrack.position.set(0, frontPouchY + L.pouchH * 0.34, frontPouchZ + L.pouchD * 0.48);
    const zipPull = makeMesh('ruck_front_zip_pull', makeRoundedBox(0.016 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4), matHardware);
    zipPull.position.set(0.055 * S, frontPouchY + L.pouchH * 0.28, frontPouchZ + L.pouchD * 0.54);
    packSwayPivot.add(zipTrack, zipPull);

    for (let i = 0; i < 3; i++) {
        const barY = L.packCenterY + 0.035 * S + i * 0.044 * S;
        const molleBar = makeMesh(`ruck_molle_bar_${i + 1}`, makeRoundedBox(L.packW * 0.78, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4), matTrim);
        molleBar.position.set(0, barY, L.packCenterZ + L.packD * 0.5 + 0.005 * S);
        packSwayPivot.add(molleBar);
    }

    const patchPlate = makeMesh('ruck_patch_velcro_plate', makeRoundedBox(0.115 * S, 0.062 * S, 0.012 * S, 0.004 * S, 2, 2.4), matRubber);
    patchPlate.position.set(0, frontPouchY - 0.008 * S, frontPouchZ + L.pouchD * 0.5 + 0.002 * S);
    packSwayPivot.add(patchPlate);
    mountSurfaceDecal('ruck_morale_patch_decal', patchPlate, matPatchDecal, [0.104 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Side compression straps & buckles
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        for (const [bIdx, yOff] of [-0.08 * S, 0.07 * S].entries()) {
            const compStrap = makeMesh(`side_comp_strap_${tag}_${bIdx + 1}`, makeRoundedBox(0.016 * S, 0.022 * S, L.packD * 0.88, 0.004 * S, 2, 2.4), matTrim);
            compStrap.position.set(sgn * (L.packW * 0.5 + 0.004 * S), L.packCenterY + yOff, L.packCenterZ);
            const compBuckle = makeMesh(`side_comp_buckle_${tag}_${bIdx + 1}`, makeRoundedBox(0.020 * S, 0.030 * S, 0.036 * S, 0.005 * S, 2, 2.4), matHardware);
            compBuckle.position.set(sgn * (L.packW * 0.5 + 0.008 * S), L.packCenterY + yOff, L.packCenterZ + 0.02 * S);
            packSwayPivot.add(compStrap, compBuckle);
        }
    }

    // ---- 3. Asymmetric Narrative Tactical Gear Cluster (structure knob: hasSideGear) ----
    if (L.hasSideGear) {
        // Left flank (-X): Tactical canteen in holster + glowing chem-light strobe beacon
        const canteenGroup = makeGroup('canteen_assembly');
        canteenGroup.position.set(-(L.packW * 0.5 + L.rCanteen * 0.88), L.packCenterY - 0.04 * S, L.packCenterZ + 0.01 * S);
        const canteenGeo = makeLatheProfile([
            [0, -0.075 * S], [L.rCanteen * 0.88, -0.075 * S], [L.rCanteen, -0.058 * S],
            [L.rCanteen, 0.052 * S], [L.rCanteen * 0.72, 0.070 * S],
            [L.rCanteen * 0.44, 0.074 * S], [L.rCanteen * 0.44, 0.095 * S], [0, 0.095 * S]
        ], 14);
        const canteenBody = markNamedPart(makeMesh('side_canteen_body', canteenGeo, matRubber));
        const canteenCap = makeMesh('side_canteen_cap', makeLatheProfile([
            [0, 0.090 * S], [L.rCanteen * 0.52, 0.090 * S], [L.rCanteen * 0.52, 0.114 * S], [0, 0.114 * S]
        ], 12), matHardware);
        const canteenHolster = makeMesh('side_canteen_holster', makeRoundedBox(L.rCanteen * 2.15, 0.095 * S, L.rCanteen * 2.15, 0.014 * S, 2, 2.4), matCanvas);
        canteenHolster.position.set(0.006 * S, -0.032 * S, 0);
        canteenGroup.add(canteenBody, canteenCap, canteenHolster);
        packSwayPivot.add(canteenGroup);

        // Tactical chem-light / strobe beacon clipped to left upper MOLLE
        const beaconClip = makeMesh('beacon_clip', makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4), matHardware);
        beaconClip.position.set(-(L.packW * 0.5 + 0.010 * S), L.packCenterY + 0.135 * S, L.packCenterZ + 0.045 * S);
        const beaconTube = markNamedPart(makeMesh('tactical_beacon_core', makeLatheProfile([
            [0, -0.042 * S], [L.rBeacon, -0.042 * S], [L.rBeacon, 0.042 * S], [0, 0.042 * S]
        ], 10), matBeacon, false));
        beaconTube.position.set(-(L.packW * 0.5 + 0.018 * S), L.packCenterY + 0.105 * S, L.packCenterZ + 0.052 * S);
        beaconTube.rotation.z = 0.16;
        packSwayPivot.add(beaconClip, beaconTube);

        // Right flank (+X): Modular comms radio pouch + flexible whip antenna
        const radioPouch = markNamedPart(makeMesh('side_radio_pouch', makeRoundedBox(0.072 * S, 0.145 * S, 0.088 * S, 0.014 * S, 2, 2.5), matTrim));
        radioPouch.position.set(L.packW * 0.5 + 0.028 * S, L.packCenterY + 0.025 * S, L.packCenterZ - 0.012 * S);
        const radioDial = makeMesh('side_radio_dial', makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.012 * S, 0.024 * S], [0, 0.024 * S]
        ], 10), matHardware);
        radioDial.position.set(L.packW * 0.5 + 0.036 * S, L.packCenterY + 0.095 * S, L.packCenterZ + 0.008 * S);
        const antennaBase = makeMesh('comms_antenna_base', makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.010 * S, 0.032 * S], [0, 0.032 * S]
        ], 10), matHardware);
        antennaBase.position.set(L.packW * 0.5 + 0.028 * S, L.packCenterY + 0.092 * S, L.packCenterZ - 0.024 * S);
        const antennaWhip = markNamedPart(makeMesh(
            'comms_antenna_whip',
            makeTaperedTube(
                [
                    [L.packW * 0.5 + 0.028 * S, L.packCenterY + 0.115 * S, L.packCenterZ - 0.024 * S],
                    [L.packW * 0.5 + 0.034 * S, L.packCenterY + 0.255 * S, L.packCenterZ - 0.016 * S],
                    [L.packW * 0.5 + 0.046 * S, L.packCenterY + 0.375 * S, L.packCenterZ + 0.012 * S]
                ],
                [L.rAntenna, L.rAntenna * 0.68, L.rAntenna * 0.40],
                10, 6
            ),
            matRubber
        ));
        const antennaTip = makeMesh('comms_antenna_led', makeLatheProfile([
            [0, -0.007 * S], [0.008 * S, 0], [0, 0.009 * S]
        ], 8), matBeacon, false);
        antennaTip.position.set(L.packW * 0.5 + 0.046 * S, L.packCenterY + 0.378 * S, L.packCenterZ + 0.013 * S);
        packSwayPivot.add(radioPouch, radioDial, antennaBase, antennaWhip, antennaTip);

        // Under-slung rolled bivouac bedroll with twin leather cinch straps
        const rollY = L.packCenterY - L.packH * 0.5 - L.rRoll * 0.88;
        const rollGeo = makeLatheProfile([
            [0, -L.rollLen * 0.5], [L.rRoll * 0.88, -L.rollLen * 0.5], [L.rRoll, -L.rollLen * 0.44],
            [L.rRoll * 0.96, 0], [L.rRoll, L.rollLen * 0.44],
            [L.rRoll * 0.88, L.rollLen * 0.5], [0, L.rollLen * 0.5]
        ], 16);
        const bedrollMesh = markNamedPart(makeMesh('under_bedroll', rollGeo, matBedroll));
        bedrollMesh.rotation.z = Math.PI * 0.5;
        bedrollMesh.position.set(0, rollY, L.packCenterZ);
        packSwayPivot.add(bedrollMesh);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const strapRing = makeMesh(`bedroll_cinch_${tag}`, makeLatheProfile([
                [0, -0.012 * S], [L.rRoll + 0.007 * S, -0.012 * S], [L.rRoll + 0.007 * S, 0.012 * S], [0, 0.012 * S]
            ], 14), matTrim);
            strapRing.rotation.z = Math.PI * 0.5;
            strapRing.position.set(sgn * (L.rollLen * 0.28), rollY, L.packCenterZ);
            const cinchBuckle = makeMesh(`bedroll_buckle_${tag}`, makeRoundedBox(0.026 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4), matHardware);
            cinchBuckle.position.set(sgn * (L.rollLen * 0.28), rollY, L.packCenterZ + L.rRoll + 0.008 * S);
            packSwayPivot.add(strapRing, cinchBuckle);
        }
    }

    // ---- 4. Articulated Top Flap Lid (Zeroed Pivot + Offset Sink) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const lidShell = markNamedPart(makeMesh(
        'ruck_lid_shell',
        makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.022 * S, { segments: 2, smoothness: 2.5, taper: 0.90, taperAnchor: 'bottom' }),
        matCanvas
    ));
    lidShell.position.set(0, L.lidH * 0.34, L.lidD * 0.46);
    lidOffset.add(lidShell);

    const lidTopPocket = makeMesh('ruck_lid_map_pocket', makeRoundedBox(L.lidW * 0.74, 0.024 * S, L.lidD * 0.64, 0.010 * S, 2, 2.5), matTrim);
    lidTopPocket.position.set(0, L.lidH * 0.78, L.lidD * 0.44);
    lidOffset.add(lidTopPocket);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const latchStrap = makeMesh(`lid_latch_strap_${tag}`, makeRoundedBox(0.032 * S, 0.115 * S, 0.014 * S, 0.004 * S, 2, 2.4), matTrim);
        latchStrap.position.set(sgn * (L.lidW * 0.28), -0.015 * S, L.lidD * 0.92);
        const latchBuckle = markNamedPart(makeMesh(`lid_latch_buckle_${tag}`, makeRoundedBox(0.042 * S, 0.046 * S, 0.020 * S, 0.006 * S, 2, 2.4), matHardware));
        latchBuckle.position.set(sgn * (L.lidW * 0.28), -0.056 * S, L.lidD * 0.94);
        lidOffset.add(latchStrap, latchBuckle);
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.packCenterY + L.packH * 0.36, L.packCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOffset, [0, L.lidH * 0.92, L.lidD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('belt_pouch_l', packSwayPivot, [-(L.packW * 0.5 + 0.03 * S), L.packCenterY, L.packCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_pack_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ + 0.02 * S],
        halfExtents: [L.packW * 0.58, L.packH * 0.52, L.packD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_lid', type: 'box', parentNode: lidOffset,
        center: [0, L.lidH * 0.36, L.lidD * 0.46],
        halfExtents: [L.lidW * 0.50, L.lidH * 0.52, L.lidD * 0.50],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}