// Asset: tactical_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
// Host-envelope-aware tactical field pack with conformed straps, recessed cargo bay & asymmetric comm/canteen cluster

export const meta = {
    id: 'tactical_backpack',
    name: 'Tactical Field Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'modular_molle', 'tactical_storage'],
    sceneTags: ['backpack', 'tactical', 'military', 'wearable', 'back_mount', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'urban_stealth'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Recon Pack', values: { colorway: 'ranger_olive', strapMode: 'worn', pauldronsTier: 2, hasSideGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Light Pack', values: { colorway: 'coyote_tan', strapMode: 'tucked', pauldronsTier: 1, hasSideGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Assault Rig', values: { colorway: 'coyote_tan', strapMode: 'worn', pauldronsTier: 3, hasSideGear: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open', values: { colorway: 'urban_stealth', strapMode: 'worn', pauldronsTier: 2, hasSideGear: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleek Recon', values: { colorway: 'urban_stealth', strapMode: 'tucked', pauldronsTier: 2, hasSideGear: true, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_recon_helmet', 'field_nvg_goggles', 'ranger_ammo_quiver', 'combat_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'urban_stealth'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, hasSideGear, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { fabric: '#4B5B44', trim: '#2E342D', leather: '#5A4634', metal: '#4C545E', emissive: '#FF9E2C', patchBg: '#2B3527', patchFg: '#D4A24C' },
        coyote_tan: { fabric: '#9E825E', trim: '#5E4B35', leather: '#6E4F32', metal: '#554E45', emissive: '#FF9E2C', patchBg: '#4A3B28', patchFg: '#F4E2C1' },
        urban_stealth: { fabric: '#3B424C', trim: '#22272E', leather: '#333942', metal: '#6E7A88', emissive: '#00E5FF', patchBg: '#1D2228', patchFg: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const backClearZ = Math.max(0.014, clr.backClearZ ?? 0.018) * S;
    const packW = 0.34 * S;
    const packH = 0.44 * S;
    const packD = 0.185 * S;
    const swayPivotY = 0.13 * S;
    const swayPivotZ = backClearZ + 0.022 * S;
    const packCenterY = -0.155 * S;
    const packCenterZ = packD * 0.5 + 0.010 * S;
    const packTopY = packCenterY + packH * 0.5;
    const packBotY = packCenterY - packH * 0.5;

    const L = strictLayout({
        S,
        backClearZ,
        torsoHalfW: (clr.torsoHalfW ?? 0.17) * S,
        torsoDepth: (clr.torsoDepth ?? 0.13) * S,
        shoulderBridgeY: (clr.shoulderBridgeY ?? 0.18) * S,
        strapClearance: (clr.strapClearance ?? 0.014) * S,
        mountZ: (clr.mountZ ?? 0.0) * S,
        packW,
        packH,
        packD,
        swayPivotY,
        swayPivotZ,
        packCenterY,
        packCenterZ,
        packTopY,
        packBotY,
        lidHingeY: packTopY + 0.008 * S,
        lidHingeZ: 0.016 * S,
        lidThick: 0.044 * S,
        strapTopX: Math.min(packW * 0.34, (clr.torsoHalfW ?? 0.17) * 0.72 * S),
        strapTopY: 0.145 * S,
        strapBotX: packW * 0.38,
        strapBotY: -0.185 * S,
        rCanteen: 0.042 * S,
        rBedroll: 0.048 * S,
        rAntenna: 0.0055 * S
    });

    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_pack_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLens = makeMat('mat_pack_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matEmissive = makeMat('mat_pack_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.14, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMoralePatch = makeCanvasDecal('mat_morale_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.patchFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.patchFg;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.76, h * 0.44);
        ctx.lineTo(w * 0.65, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.31);
        ctx.lineTo(w * 0.35, h * 0.44);
        ctx.lineTo(w * 0.24, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.38);
        ctx.lineTo(w * 0.76, h * 0.62);
        ctx.lineTo(w * 0.65, h * 0.62);
        ctx.lineTo(w * 0.5, h * 0.49);
        ctx.lineTo(w * 0.35, h * 0.62);
        ctx.lineTo(w * 0.24, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECON-04', w * 0.5, h * 0.78, w * 0.78);
    }, {
        size: 256, roughness: 0.76, metalness: 0.02,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.emissive, nightEmissiveIntensity: nightMode ? 0.35 : 0.0
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.fabric);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_emissive) {
            matByName.mat_pack_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_pack_emissive, p.emissive, 0.22);
            setNightEmissive(matByName.mat_pack_emissive, p.emissive, 1.45);
        }
        if (matByName.mat_morale_patch) {
            setDayEmissive(matByName.mat_morale_patch, '#000000', 0.0);
            setNightEmissive(matByName.mat_morale_patch, p.emissive, 0.35);
        }
    });

    // ---- 1. Back Harness Frame & Ergonomic Pads (Mounted on anim_root) ----
    const backFrame = markNamedPart(makeMesh(
        'back_frame_plate',
        makeRoundedBox(L.packW * 0.90, L.packH * 0.88, 0.026 * S, 0.010 * S, 2, 2.35),
        matTrim
    ));
    backFrame.position.set(0, -0.02 * S, L.backClearZ + 0.010 * S);
    animGroup.add(backFrame);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pad = makeMesh(
            `back_mesh_pad_${tag}`,
            makeRoundedBox(L.packW * 0.32, L.packH * 0.56, 0.022 * S, 0.009 * S, 2, 2.4),
            matLeather
        );
        pad.position.set(sgn * L.packW * 0.24, 0.03 * S, L.backClearZ + 0.002 * S);
        animGroup.add(pad);

        const dRing = makeMesh(
            `harness_dring_${tag}`,
            makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.2),
            matMetal
        );
        dRing.position.set(sgn * L.strapTopX, L.strapTopY, L.backClearZ + 0.016 * S);
        animGroup.add(dRing);
    }

    const lumbarPad = makeMesh(
        'lumbar_cushion_pad',
        makeRoundedBox(L.packW * 0.78, 0.105 * S, 0.028 * S, 0.012 * S, 2, 2.45),
        matLeather
    );
    lumbarPad.position.set(0, -0.175 * S, L.backClearZ + 0.004 * S);
    animGroup.add(lumbarPad);

    const carryHandle = markNamedPart(makeMesh(
        'top_carry_handle',
        makeTaperedTube([
            [-0.068 * S, L.strapTopY + 0.03 * S, L.backClearZ + 0.018 * S],
            [-0.048 * S, L.strapTopY + 0.092 * S, L.backClearZ + 0.022 * S],
            [0.048 * S, L.strapTopY + 0.092 * S, L.backClearZ + 0.022 * S],
            [0.068 * S, L.strapTopY + 0.03 * S, L.backClearZ + 0.018 * S]
        ], 0.012 * S, 12, 8, { profile: 'strap', aspect: 0.55 }),
        matTrim
    ));
    animGroup.add(carryHandle);

    if (strapMode === 'worn') {
        const strapEnv = {
            torsoHalfW: L.torsoHalfW,
            torsoDepth: L.torsoDepth,
            shoulderBridgeY: L.shoulderBridgeY,
            strapClearance: L.strapClearance,
            mountZ: L.mountZ,
            backClearZ: L.backClearZ
        };
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const strapGeo = makeTorsoConformedStrap(
                strapEnv,
                [sgn * L.strapTopX, L.strapTopY, L.backClearZ + 0.014 * S],
                [sgn * L.strapBotX, L.strapBotY, L.backClearZ + 0.014 * S],
                { mode: 'over_shoulder', strapWidth: 0.040 * S, strapThick: 0.012 * S, inBackMountSpace: true, zeroOrigin: false }
            );
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matTrim)));
        }
        const chestStrapGeo = makeTorsoConformedStrap(
            strapEnv,
            [-L.strapTopX * 0.92, 0.01 * S, L.backClearZ + 0.012 * S],
            [L.strapTopX * 0.92, 0.01 * S, L.backClearZ + 0.012 * S],
            { mode: 'cross_chest', strapWidth: 0.024 * S, strapThick: 0.008 * S, inBackMountSpace: true, zeroOrigin: false }
        );
        animGroup.add(makeMesh('sternum_cross_strap', chestStrapGeo, matLeather));
    } else {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const tuckedLoop = makeMesh(
                `tucked_strap_${tag}`,
                makeRoundedBox(0.044 * S, L.packH * 0.66, 0.014 * S, 0.005 * S, 2, 2.2),
                matTrim
            );
            tuckedLoop.position.set(sgn * L.strapTopX, -0.02 * S, L.backClearZ - 0.002 * S);
            const tuckedBuckle = makeMesh(
                `tucked_buckle_${tag}`,
                makeRoundedBox(0.050 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.2),
                matMetal
            );
            tuckedBuckle.position.set(sgn * L.strapTopX, -0.14 * S, L.backClearZ - 0.002 * S);
            animGroup.add(tuckedLoop, tuckedBuckle);
        }
    }

    // ---- 2. Articulated Pack Sway Pivot & Primary Hull ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainBody = markNamedPart(makeMesh(
        'pack_main_body',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.92, taperAnchor: 'bottom' }),
        matFabric
    ));
    mainBody.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(mainBody);

    const reinforcedBase = makeMesh(
        'pack_reinforced_base',
        makeRoundedBox(L.packW * 1.015, 0.072 * S, L.packD * 1.015, 0.022 * S, 2, 2.3),
        matTrim
    );
    reinforcedBase.position.set(0, L.packBotY + 0.030 * S, L.packCenterZ);
    packSwayPivot.add(reinforcedBase);

    // Recessed Top Cargo Bay (visible when flap_lid_pivot opens)
    const topCargoBay = markNamedPart(makeMesh(
        'pack_top_cargo_bay',
        makeRecessedPanel(L.packW * 0.84, 0.064 * S, L.packD * 0.80, 0.022 * S, 0.044 * S, 0.007 * S, { upAxis: '+y' }),
        matTrim
    ));
    topCargoBay.position.set(0, L.packTopY - 0.010 * S, L.packCenterZ);
    packSwayPivot.add(topCargoBay);

    const interiorSupplyPack = makeMesh(
        'interior_supply_roll',
        makeRoundedBox(L.packW * 0.62, 0.034 * S, L.packD * 0.56, 0.012 * S, 2, 2.4),
        matLeather
    );
    interiorSupplyPack.position.set(0, L.packTopY - 0.016 * S, L.packCenterZ);
    packSwayPivot.add(interiorSupplyPack);

    // ---- 3. Front Admin Pouch, Lower Utility Pouch, MOLLE Webbing & Morale Patch ----
    const adminPouch = markNamedPart(makeMesh(
        'front_admin_pouch',
        makeRoundedBox(L.packW * 0.78, 0.145 * S, 0.056 * S, 0.016 * S, 2, 2.35),
        matFabric
    ));
    adminPouch.position.set(0, L.packCenterY + 0.078 * S, L.packCenterZ + L.packD * 0.5 + 0.018 * S);
    packSwayPivot.add(adminPouch);

    const lowerPouch = markNamedPart(makeMesh(
        'front_lower_pouch',
        makeRoundedBox(L.packW * 0.84, 0.155 * S, 0.068 * S, 0.018 * S, 2, 2.35),
        matFabric
    ));
    lowerPouch.position.set(0, L.packCenterY - 0.105 * S, L.packCenterZ + L.packD * 0.5 + 0.024 * S);
    packSwayPivot.add(lowerPouch);

    const lowerPouchZipTrim = makeMesh(
        'front_lower_zip_trim',
        makeRoundedBox(L.packW * 0.76, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.2),
        matTrim
    );
    lowerPouchZipTrim.position.set(0, L.packCenterY - 0.042 * S, L.packCenterZ + L.packD * 0.5 + 0.056 * S);
    packSwayPivot.add(lowerPouchZipTrim);

    // Horizontal MOLLE webbing rows on lower pouch (stepped proud >= 6mm)
    for (let i = 0; i < 3; i++) {
        const webY = L.packCenterY - 0.072 * S - i * 0.036 * S;
        const molleBar = makeMesh(
            `molle_webbing_${i + 1}`,
            makeRoundedBox(L.packW * 0.76, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matTrim
        );
        molleBar.position.set(0, webY, L.packCenterZ + L.packD * 0.5 + 0.060 * S);
        packSwayPivot.add(molleBar);
    }

    // Dual front vertical compression straps & chunky quick-release buckles
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const strapX = sgn * L.packW * 0.28;
        const compStrap = makeMesh(
            `front_comp_strap_${tag}`,
            makeRoundedBox(0.026 * S, L.packH * 0.80, 0.012 * S, 0.004 * S, 2, 2.2),
            matTrim
        );
        compStrap.position.set(strapX, L.packCenterY - 0.01 * S, L.packCenterZ + L.packD * 0.5 + 0.054 * S);
        const compBuckle = makeMesh(
            `front_comp_buckle_${tag}`,
            makeRoundedBox(0.040 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            matMetal
        );
        compBuckle.position.set(strapX, L.packCenterY - 0.008 * S, L.packCenterZ + L.packD * 0.5 + 0.060 * S);
        packSwayPivot.add(compStrap, compBuckle);
    }

    // Morale patch decal on unobstructed front admin pouch face
    mountSurfaceDecal('morale_patch_decal', adminPouch, matMoralePatch, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // ---- 4. Articulated Top Storm Flap Lid (hinge_mechanism) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: 0
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * Math.PI * 0.48, 0, 0] });

    const lidShell = markNamedPart(makeMesh(
        'flap_lid_shell',
        makeRoundedBox(L.packW * 0.98, L.lidThick, L.packD * 1.12, 0.018 * S, 2, 2.4),
        matFabric
    ));
    lidShell.position.set(0, L.lidThick * 0.5, L.packD * 0.50);
    flapLidOffset.add(lidShell);

    const lidTopPocket = makeMesh(
        'flap_lid_top_pocket',
        makeRoundedBox(L.packW * 0.74, 0.026 * S, L.packD * 0.72, 0.010 * S, 2, 2.35),
        matTrim
    );
    lidTopPocket.position.set(0, L.lidThick + 0.008 * S, L.packD * 0.48);
    flapLidOffset.add(lidTopPocket);

    // Top-down visual detail: criss-cross shock bungee cord + cinch lock
    const bungeeA = makeStrutBetween(
        'lid_bungee_a',
        [-L.packW * 0.30, L.lidThick + 0.022 * S, L.packD * 0.22],
        [L.packW * 0.30, L.lidThick + 0.022 * S, L.packD * 0.74],
        0.0055 * S, matLeather, { embed: 0.008 * S, parent: flapLidOffset }
    );
    const bungeeB = makeStrutBetween(
        'lid_bungee_b',
        [L.packW * 0.30, L.lidThick + 0.022 * S, L.packD * 0.22],
        [-L.packW * 0.30, L.lidThick + 0.022 * S, L.packD * 0.74],
        0.0055 * S, matLeather, { embed: 0.008 * S, parent: flapLidOffset }
    );
    const bungeeToggle = makeMesh(
        'lid_bungee_toggle',
        makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.2),
        matMetal
    );
    bungeeToggle.position.set(0, L.lidThick + 0.026 * S, L.packD * 0.48);
    flapLidOffset.add(bungeeA, bungeeB, bungeeToggle);

    // Lid front lip overhang & dual latch tongues
    const lidFrontLip = makeMesh(
        'flap_lid_front_lip',
        makeRoundedBox(L.packW * 0.92, 0.068 * S, 0.028 * S, 0.010 * S, 2, 2.3),
        matFabric
    );
    lidFrontLip.position.set(0, -0.014 * S, L.packD * 1.02);
    flapLidOffset.add(lidFrontLip);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const latchTab = makeMesh(
            `lid_latch_tab_${tag}`,
            makeRoundedBox(0.032 * S, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.2),
            matMetal
        );
        latchTab.position.set(sgn * L.packW * 0.28, -0.026 * S, L.packD * 1.038);
        flapLidOffset.add(latchTab);
    }

    // ---- 5. Asymmetric Tactical Side & Bottom Gear Cluster (Structure Knob) ----
    if (hasSideGear) {
        // Left side (-X): Canteen holster + sculpted tactical canteen + carabiner
        const sideHolsterL = markNamedPart(makeMesh(
            'side_canteen_holster',
            makeRoundedBox(0.088 * S, 0.145 * S, 0.098 * S, 0.018 * S, 2, 2.35),
            matTrim
        ));
        sideHolsterL.position.set(-L.packW * 0.5 - 0.028 * S, L.packCenterY - 0.065 * S, L.packCenterZ);
        packSwayPivot.add(sideHolsterL);

        const canteenProfile = [
            [0, 0], [L.rCanteen * 0.92, 0], [L.rCanteen, 0.018 * S],
            [L.rCanteen, 0.145 * S], [L.rCanteen * 0.78, 0.175 * S],
            [L.rCanteen * 0.44, 0.185 * S], [L.rCanteen * 0.44, 0.205 * S],
            [L.rCanteen * 0.52, 0.208 * S], [L.rCanteen * 0.52, 0.228 * S], [0, 0.228 * S]
        ];
        const canteen = markNamedPart(makeMesh(
            'tactical_canteen',
            makeLatheProfile(canteenProfile, 14),
            matMetal
        ));
        canteen.position.set(-L.packW * 0.5 - 0.030 * S, L.packCenterY - 0.132 * S, L.packCenterZ);
        packSwayPivot.add(canteen);

        const carabinerL = makeMesh(
            'side_carabiner_l',
            makeTaperedTube([
                [-L.packW * 0.5 - 0.004 * S, L.packCenterY + 0.095 * S, L.packCenterZ],
                [-L.packW * 0.5 - 0.032 * S, L.packCenterY + 0.088 * S, L.packCenterZ + 0.014 * S],
                [-L.packW * 0.5 - 0.026 * S, L.packCenterY + 0.048 * S, L.packCenterZ + 0.010 * S],
                [-L.packW * 0.5 - 0.004 * S, L.packCenterY + 0.056 * S, L.packCenterZ - 0.006 * S]
            ], 0.0065 * S, 10, 6, { closed: true }),
            matMetal
        );
        packSwayPivot.add(carabinerL);

        // Right side (+X): Tactical comm radio + strobe beacon + articulated whip antenna
        const radioBody = markNamedPart(makeMesh(
            'tactical_comm_radio',
            makeRoundedBox(0.064 * S, 0.155 * S, 0.076 * S, 0.012 * S, 2, 2.3),
            matTrim
        ));
        radioBody.position.set(L.packW * 0.5 + 0.024 * S, L.packCenterY + 0.025 * S, L.packCenterZ + 0.008 * S);
        packSwayPivot.add(radioBody);

        const radioCradle = makeMesh(
            'radio_molle_cradle',
            makeRoundedBox(0.074 * S, 0.082 * S, 0.086 * S, 0.010 * S, 2, 2.25),
            matLeather
        );
        radioCradle.position.set(L.packW * 0.5 + 0.022 * S, L.packCenterY - 0.012 * S, L.packCenterZ + 0.008 * S);
        packSwayPivot.add(radioCradle);

        const radioScreen = makeMesh(
            'radio_display_glass',
            makeRoundedBox(0.012 * S, 0.044 * S, 0.046 * S, 0.003 * S, 2, 2.1),
            matLens, false
        );
        radioScreen.position.set(L.packW * 0.5 + 0.054 * S, L.packCenterY + 0.062 * S, L.packCenterZ + 0.008 * S);
        packSwayPivot.add(radioScreen);

        const radioLed = makeMesh(
            'radio_status_led',
            makeRoundedBox(0.010 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.1),
            matEmissive, false
        );
        radioLed.position.set(L.packW * 0.5 + 0.056 * S, L.packCenterY + 0.092 * S, L.packCenterZ + 0.028 * S);
        packSwayPivot.add(radioLed);

        // Articulated folding comm whip antenna
        const antennaPivot = markNamedPart(mountPivotAtLocal(
            'antenna_pivot',
            packSwayPivot,
            [L.packW * 0.5 + 0.026 * S, L.packCenterY + 0.098 * S, L.packCenterZ - 0.012 * S],
            { role: 'antenna_whip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 75], z: [-15, 15] } }
        ));
        const antennaBase = makeMesh(
            'antenna_base_collar',
            makeLatheProfile([[0, -0.010 * S], [0.014 * S, -0.010 * S], [0.014 * S, 0.024 * S], [0.009 * S, 0.034 * S], [0, 0.034 * S]], 10),
            matMetal
        );
        const antennaWhip = makeMesh(
            'antenna_whip_mast',
            makeTaperedTube([[0, 0.022 * S, 0], [0.008 * S, 0.14 * S, -0.010 * S], [0.014 * S, 0.26 * S, -0.024 * S]], [L.rAntenna, L.rAntenna * 0.42], 10, 6),
            matTrim
        );
        const antennaTip = makeMesh(
            'antenna_tip_bead',
            makeRoundedBox(0.012 * S, 0.016 * S, 0.012 * S, 0.005 * S, 2, 2.2),
            matEmissive, false
        );
        antennaTip.position.set(0.014 * S, 0.262 * S, -0.024 * S);
        antennaPivot.add(antennaBase, antennaWhip, antennaTip);

        // Localized IR / tactical strobe beacon on upper-right lid corner
        const strobeHousing = makeMesh(
            'tactical_strobe_housing',
            makeRoundedBox(0.044 * S, 0.030 * S, 0.044 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        strobeHousing.position.set(L.packW * 0.34, L.lidThick + 0.012 * S, L.packD * 0.72);
        const strobeCore = makeMesh(
            'tactical_strobe_core',
            makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.008 * S, 2, 2.3),
            matEmissive, false
        );
        strobeCore.position.set(L.packW * 0.34, L.lidThick + 0.026 * S, L.packD * 0.72);
        flapLidOffset.add(strobeHousing, strobeCore);

        // Bottom slung tactical bedroll + twin cinch straps
        const bedrollGeo = makeLatheProfile([
            [0, -L.packW * 0.44], [L.rBedroll * 0.88, -L.packW * 0.44], [L.rBedroll, -L.packW * 0.40],
            [L.rBedroll, L.packW * 0.40], [L.rBedroll * 0.88, L.packW * 0.44], [0, L.packW * 0.44]
        ], 14);
        bedrollGeo.rotateZ(-Math.PI * 0.5);
        const bedroll = markNamedPart(makeMesh('bottom_bedroll', bedrollGeo, matLeather));
        bedroll.position.set(0, L.packBotY - L.rBedroll * 0.82, L.packCenterZ + 0.010 * S);
        packSwayPivot.add(bedroll);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const strapRingGeo = makeLatheProfile([
                [0, -0.014 * S], [L.rBedroll * 1.08, -0.014 * S], [L.rBedroll * 1.08, 0.014 * S], [0, 0.014 * S]
            ], 12);
            strapRingGeo.rotateZ(-Math.PI * 0.5);
            const strapRing = makeMesh(`bedroll_cinch_strap_${tag}`, strapRingGeo, matTrim);
            strapRing.position.set(sgn * L.packW * 0.27, L.packBotY - L.rBedroll * 0.82, L.packCenterZ + 0.010 * S);
            packSwayPivot.add(strapRing);
        }
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.packTopY - 0.014 * S, L.packCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', flapLidOffset, [0, L.lidThick + 0.024 * S, L.packD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('belt_pouch_l', packSwayPivot, [-L.packW * 0.5 - 0.025 * S, L.packCenterY, L.packCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_back_frame', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, L.backClearZ + 0.012 * S],
        halfExtents: [L.packW * 0.46, L.packH * 0.45, 0.022 * S],
        layer: 'equipment'
    });
    addAutoCollider([mainBody, adminPouch, lowerPouch], {
        name: 'col_pack_body', type: 'box', parentNode: packSwayPivot, pad: 0.01 * S, layer: 'equipment'
    });
    addAutoCollider([lidShell, lidTopPocket], {
        name: 'col_flap_lid', type: 'box', parentNode: flapLidOffset, pad: 0.006 * S, layer: 'equipment'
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