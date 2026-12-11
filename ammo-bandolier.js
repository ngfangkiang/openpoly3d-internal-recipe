// Asset: ammo_bandolier | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (ammo_quiver) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'ammo_bandolier',
    name: 'Ammo Bandolier',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'ammo_storage'],
    sceneTags: ['ammo', 'bandolier', 'wearable', 'tactical', 'back_mount', 'ranger'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'tactical_olive', 'cyber_obsidian'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        cartridgeCount: { type: 'number', group: 'structure', default: 9, min: 5, max: 11, step: 2 },
        hasSidePouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Bandolier', values: { colorway: 'ranger_leather', strapMode: 'worn', cartridgeCount: 9, hasSidePouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Light Sling', values: { colorway: 'ranger_leather', strapMode: 'tucked', cartridgeCount: 5, hasSidePouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tactical Load', values: { colorway: 'tactical_olive', strapMode: 'worn', cartridgeCount: 11, hasSidePouch: true, openAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Tracer', values: { colorway: 'cyber_obsidian', strapMode: 'worn', cartridgeCount: 9, hasSidePouch: true, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Field Olive Trim', values: { colorway: 'tactical_olive', strapMode: 'worn', cartridgeCount: 7, hasSidePouch: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_field_pack', 'ranger_leather_hood', 'brass_ammo_crate', 'scout_flare_pistol'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'tactical_olive', 'cyber_obsidian'], 'ranger_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const cartridgeCount = clampInt(options.cartridgeCount, 5, 11, 9);
    const hasSidePouch = options.hasSidePouch !== undefined ? Boolean(options.hasSidePouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, cartridgeCount, hasSidePouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: { leather: '#6E4726', trim: '#4A2E18', brass: '#D4A24C', steel: '#4B535E', copper: '#C97A42', cloth: '#5B4E3C', core: '#FF9E2C' },
        tactical_olive: { leather: '#4A5D3F', trim: '#313C2B', brass: '#C7A048', steel: '#3A414A', copper: '#C4733B', cloth: '#3E4638', core: '#76FF03' },
        cyber_obsidian: { leather: '#333942', trim: '#232830', brass: '#B8C4D0', steel: '#2A3038', copper: '#6E7C8E', cloth: '#2B313B', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        mountPadW: 0.24 * S,
        mountPadH: 0.30 * S,
        mountPadD: 0.024 * S,
        mountPadZ: Math.max(0.016 * S, (clr.backClearZ || 0.016) * S),
        swayY: 0.11 * S,
        swayZ: Math.max(0.036 * S, (clr.backClearZ || 0.016) * S + 0.022 * S),
        slingLen: (0.42 + (cartridgeCount - 5) * 0.024) * S,
        slingW: 0.095 * S,
        slingThick: 0.022 * S,
        slingAngleZ: -0.54,
        rShell: 0.0125 * S,
        shellH: 0.072 * S,
        pouchW: 0.145 * S,
        pouchH: 0.135 * S,
        pouchD: 0.078 * S,
        pouchX: -0.095 * S,
        pouchY: -0.185 * S,
        pouchZ: 0.052 * S,
        rCanister: 0.034 * S,
        canisterH: 0.145 * S,
        canisterX: 0.135 * S,
        canisterY: -0.165 * S,
        canisterZ: 0.048 * S,
        strapTopX: Math.min(0.16 * S, (clr.torsoHalfW || 0.16) * 0.78 * S),
        strapTopY: 0.14 * S,
        strapBotX: Math.min(0.17 * S, (clr.torsoHalfW || 0.16) * 0.86 * S),
        strapBotY: -0.17 * S
    });

    const matLeather = makeMat('mat_leather_main', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_leather_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_casing', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_steel_dark', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCopper = makeMat('mat_copper_tip', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_cloth_liner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_tracer_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_decal_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 28, w - 36, h - 56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMMO', w * 0.5, h * 0.40, w - 56);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CAL .308', w * 0.5, h * 0.66, w - 56);
    }, { size: 256, roughness: 0.72, metalness: 0.02 });

    const matBadgeDecal = makeCanvasDecal('mat_decal_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.68, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.32, h * 0.52);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_leather_main) matByName.mat_leather_main.color.set(p.leather);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.trim);
        if (matByName.mat_brass_casing) matByName.mat_brass_casing.color.set(p.brass);
        if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.steel);
        if (matByName.mat_copper_tip) matByName.mat_copper_tip.color.set(p.copper);
        if (matByName.mat_cloth_liner) matByName.mat_cloth_liner.color.set(p.cloth);
        if (matByName.mat_tracer_core) {
            matByName.mat_tracer_core.color.set(p.core);
            setDayEmissive(matByName.mat_tracer_core, p.core, 0.22);
            setNightEmissive(matByName.mat_tracer_core, p.core, 1.45);
        }
    });

    // 1. Static Back-Mount Harness & Torso-Conformed Straps on animGroup
    const backPad = markNamedPart(makeMesh(
        'harness_back_pad',
        makeRoundedBox(L.mountPadW, L.mountPadH, L.mountPadD, 0.008 * S, 2, 2.4),
        matTrim
    ));
    backPad.position.set(0, -0.02 * S, L.mountPadZ);
    animGroup.add(backPad);

    const hangerBar = makeMesh(
        'harness_hanger_bar',
        makeRoundedBox(L.mountPadW * 0.86, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.3),
        matSteel
    );
    hangerBar.position.set(0, L.swayY, L.mountPadZ + 0.012 * S);
    animGroup.add(hangerBar);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(
                `harness_rivet_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`,
                makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matBrass
            );
            rivet.position.set(sx * (L.mountPadW * 0.38), -0.02 * S + sy * (L.mountPadH * 0.38), L.mountPadZ + L.mountPadD * 0.5 + 0.002 * S);
            animGroup.add(rivet);
        }
        const dRing = makeMesh(
            `harness_dring_${sx > 0 ? 'r' : 'l'}`,
            makeTaperedTube([
                [sx * 0.095 * S, L.swayY + 0.010 * S, L.mountPadZ + 0.012 * S],
                [sx * 0.112 * S, L.swayY + 0.002 * S, L.mountPadZ + 0.018 * S],
                [sx * 0.112 * S, L.swayY - 0.016 * S, L.mountPadZ + 0.018 * S],
                [sx * 0.095 * S, L.swayY - 0.022 * S, L.mountPadZ + 0.012 * S]
            ], 0.0055 * S, 10, 6),
            matBrass
        );
        animGroup.add(dRing);
    }

    if (strapMode === 'worn') {
        const crossStrap = markNamedPart(makeMesh(
            'bandolier_cross_strap',
            makeTorsoConformedStrap(
                clr,
                [-L.strapTopX, L.strapTopY, L.mountPadZ],
                [L.strapBotX, L.strapBotY, L.mountPadZ],
                { mode: 'cross_chest', strapWidth: 0.056 * S, strapThick: 0.014 * S, clearance: 0.012 * S, inBackMountSpace: true }
            ),
            matLeather
        ));
        animGroup.add(crossStrap);

        const stabStrap = markNamedPart(makeMesh(
            'bandolier_stabilizer_strap',
            makeTorsoConformedStrap(
                clr,
                [L.strapTopX * 0.88, L.strapTopY, L.mountPadZ],
                [-L.strapBotX * 0.82, L.strapBotY, L.mountPadZ],
                { mode: 'cross_chest', strapWidth: 0.030 * S, strapThick: 0.011 * S, clearance: 0.018 * S, inBackMountSpace: true }
            ),
            matTrim
        ));
        animGroup.add(stabStrap);

        const frontBuckle = markNamedPart(makeMesh(
            'chest_cross_buckle',
            makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.008 * S, 2, 2.4),
            matBrass
        ));
        frontBuckle.position.set(0, -0.01 * S, -((clr.torsoDepth || 0.24) + 0.026) * S);
        animGroup.add(frontBuckle);
    } else {
        for (const sx of [-1, 1]) {
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${sx > 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.044 * S, 0.095 * S, 0.018 * S, 0.007 * S, 2, 2.3),
                matLeather
            );
            tuckedLoop.position.set(sx * 0.085 * S, -0.02 * S, L.mountPadZ - 0.012 * S);
            const tuckedBuckle = makeMesh(
                `tucked_buckle_${sx > 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.050 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.2),
                matBrass
            );
            tuckedBuckle.position.set(sx * 0.085 * S, 0.025 * S, L.mountPadZ - 0.010 * S);
            animGroup.add(tuckedLoop, tuckedBuckle);
        }
    }

    // 2. Primary Swaying Bandolier Carrier under pack_sway_pivot (strict -4 deg X cap)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const slingGroup = makeGroup('bandolier_sling_assembly');
    slingGroup.position.set(0.01 * S, -0.11 * S, 0.014 * S);
    slingGroup.rotation.set(0, 0, L.slingAngleZ);
    packSwayPivot.add(slingGroup);

    const carrierBoard = markNamedPart(makeMesh(
        'bandolier_carrier_board',
        makeRoundedBox(L.slingLen, L.slingW, L.slingThick, 0.009 * S, 2, 2.4),
        matLeather
    ));
    slingGroup.add(carrierBoard);

    for (const sy of [-1, 1]) {
        const weltTrim = makeMesh(
            `bandolier_welt_${sy > 0 ? 'top' : 'bot'}`,
            makeRoundedBox(L.slingLen * 0.96, 0.011 * S, L.slingThick + 0.008 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        weltTrim.position.set(0, sy * (L.slingW * 0.44), 0.002 * S);
        slingGroup.add(weltTrim);
    }

    for (const sx of [-1, 1]) {
        const endCap = makeMesh(
            `bandolier_endcap_${sx > 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.032 * S, L.slingW + 0.008 * S, L.slingThick + 0.010 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        endCap.position.set(sx * (L.slingLen * 0.5 - 0.010 * S), 0, 0.002 * S);
        slingGroup.add(endCap);
    }

    const casingGeo = makeLatheProfile([
        [0, 0],
        [L.rShell * 1.12, 0],
        [L.rShell * 1.12, 0.006 * S],
        [L.rShell * 0.94, 0.008 * S],
        [L.rShell, 0.012 * S],
        [L.rShell, L.shellH * 0.64],
        [L.rShell * 0.72, L.shellH * 0.78],
        [L.rShell * 0.72, L.shellH * 0.92],
        [0, L.shellH * 0.92]
    ], 12);

    const tipGeo = makeLatheProfile([
        [0, 0],
        [L.rShell * 0.70, 0],
        [L.rShell * 0.66, 0.010 * S],
        [L.rShell * 0.42, 0.022 * S],
        [L.rShell * 0.14, 0.030 * S],
        [0, 0.033 * S]
    ], 12);

    const loopGeo = makeRoundedBox(L.rShell * 2.45, 0.030 * S, L.rShell * 2.25, 0.006 * S, 2, 2.3);
    const usableSpan = L.slingLen - 0.095 * S;

    for (let i = 0; i < cartridgeCount; i++) {
        const u = cartridgeCount === 1 ? 0 : (i / (cartridgeCount - 1)) - 0.5;
        const cx = u * usableSpan;
        const microTilt = (rand() - 0.5) * 0.06;
        const isTracer = i % 3 === 1;

        const loopMesh = makeMesh(`cartridge_loop_${i + 1}`, loopGeo, matTrim);
        loopMesh.position.set(cx, 0, L.slingThick * 0.5 + L.rShell * 0.65);
        slingGroup.add(loopMesh);

        const roundGroup = makeGroup(`cartridge_unit_${i + 1}`);
        roundGroup.position.set(cx, -L.shellH * 0.44, L.slingThick * 0.5 + L.rShell * 0.92);
        roundGroup.rotation.set(0, 0, microTilt);

        const casingMesh = makeMesh(`cartridge_casing_${i + 1}`, casingGeo, matBrass);
        const tipMesh = makeMesh(`cartridge_tip_${i + 1}`, tipGeo, isTracer ? matCore : matCopper);
        tipMesh.position.set(0, L.shellH * 0.88, 0);

        roundGroup.add(casingMesh, tipMesh);
        slingGroup.add(roundGroup);
    }

    const badgeMedallion = makeMesh(
        'carrier_badge_plate',
        makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.028 * S, 0.009 * S],
            [0.024 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 16),
        matSteel
    );
    badgeMedallion.rotation.x = Math.PI * 0.5;
    badgeMedallion.position.set(-L.slingLen * 0.5 + 0.042 * S, 0, L.slingThick * 0.5 + 0.004 * S);
    slingGroup.add(badgeMedallion);
    mountSurfaceDecal('decal_carrier_badge', badgeMedallion, matBadgeDecal, [0.040 * S, 0.040 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Articulated Main Ammo Dump Pouch (Recessed Bay + Hinged Flap Lid)
    const pouchBody = markNamedPart(makeMesh(
        'ammo_pouch_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, 0.042 * S, 0.007 * S, { upAxis: '+y' }),
        matLeather
    ));
    pouchBody.position.set(L.pouchX, L.pouchY, L.pouchZ);
    packSwayPivot.add(pouchBody);

    const pouchLiner = makeMesh(
        'ammo_pouch_liner',
        makeRoundedBox(L.pouchW - 0.032 * S, 0.024 * S, L.pouchD - 0.032 * S, 0.004 * S, 2, 2.2),
        matCloth
    );
    pouchLiner.position.set(L.pouchX, L.pouchY + L.pouchH * 0.5 - 0.034 * S, L.pouchZ);
    packSwayPivot.add(pouchLiner);

    for (const sx of [-1, 1]) {
        const spareRound = makeMesh(`pouch_spare_round_${sx > 0 ? 'r' : 'l'}`, casingGeo, matBrass);
        spareRound.position.set(L.pouchX + sx * 0.024 * S, L.pouchY + L.pouchH * 0.5 - 0.042 * S, L.pouchZ);
        packSwayPivot.add(spareRound);
    }

    const pouchBridge = makeMesh(
        'ammo_pouch_strap_bridge',
        makeRoundedBox(0.056 * S, 0.068 * S, 0.024 * S, 0.006 * S, 2, 2.3),
        matTrim
    );
    pouchBridge.position.set(L.pouchX, L.pouchY + L.pouchH * 0.42, L.pouchZ - L.pouchD * 0.42);
    packSwayPivot.add(pouchBridge);

    const flapLidPivot = markNamedPart(mountPivotAtLocal(
        'flap_lid_pivot',
        packSwayPivot,
        [L.pouchX, L.pouchY + L.pouchH * 0.5 + 0.004 * S, L.pouchZ - L.pouchD * 0.46],
        { role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount }
    ));

    const flapOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const flapTop = markNamedPart(makeMesh(
        'pouch_flap_top',
        makeRoundedBox(L.pouchW + 0.010 * S, 0.018 * S, L.pouchD + 0.014 * S, 0.007 * S, 2, 2.4),
        matTrim
    ));
    flapTop.position.set(0, 0.005 * S, L.pouchD * 0.5);
    flapOpenOffset.add(flapTop);

    const flapFrontTongue = markNamedPart(makeMesh(
        'pouch_flap_front',
        makeRoundedBox(L.pouchW * 0.96, 0.066 * S, 0.018 * S, 0.007 * S, 2, 2.4),
        matLeather
    ));
    flapFrontTongue.position.set(0, -0.026 * S, L.pouchD + 0.004 * S);
    flapOpenOffset.add(flapFrontTongue);

    const flapBuckle = makeMesh(
        'pouch_flap_buckle',
        makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.3),
        matBrass
    );
    flapBuckle.position.set(0, -0.044 * S, L.pouchD + 0.014 * S);
    flapOpenOffset.add(flapBuckle);

    mountSurfaceDecal('decal_pouch_stencil', flapTop, matStencilDecal, [L.pouchW * 0.72, L.pouchD * 0.68], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Quick-Draw Stripper Clip Assembly (ammo_strip_pivot)
    const ammoStripPivot = markNamedPart(mountPivotAtLocal(
        'ammo_strip_pivot',
        packSwayPivot,
        [0.105 * S, -0.015 * S, 0.046 * S],
        { role: 'ammo_draw_bundle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] } }
    ));

    const clipRail = markNamedPart(makeMesh(
        'stripper_clip_rail',
        makeRoundedBox(0.072 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.3),
        matSteel
    ));
    ammoStripPivot.add(clipRail);

    for (let j = -1; j <= 1; j++) {
        const clipCasing = makeMesh(`clip_round_${j + 2}`, casingGeo, matBrass);
        clipCasing.position.set(j * 0.022 * S, 0.004 * S, 0);
        const clipTip = makeMesh(`clip_tip_${j + 2}`, tipGeo, j === 0 ? matCore : matCopper);
        clipTip.position.set(j * 0.022 * S, 0.004 * S + L.shellH * 0.88, 0);
        ammoStripPivot.add(clipCasing, clipTip);
    }

    // 5. Optional Asymmetric Side Utility Canister & Tactical Beacon (hasSidePouch)
    if (hasSidePouch) {
        const canisterBody = markNamedPart(makeMesh(
            'side_utility_canister',
            makeLatheProfile([
                [0, 0],
                [L.rCanister * 0.88, 0],
                [L.rCanister, 0.012 * S],
                [L.rCanister, L.canisterH * 0.82],
                [L.rCanister * 0.78, L.canisterH * 0.92],
                [L.rCanister * 0.78, L.canisterH],
                [0, L.canisterH]
            ], 16),
            matSteel
        ));
        canisterBody.position.set(L.canisterX, L.canisterY - L.canisterH * 0.5, L.canisterZ);
        packSwayPivot.add(canisterBody);

        for (const ry of [-0.032 * S, 0.032 * S]) {
            const band = makeMesh(
                `canister_strap_${ry > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(L.rCanister * 2.25, 0.020 * S, L.rCanister * 2.25, 0.006 * S, 2, 2.3),
                matTrim
            );
            band.position.set(L.canisterX, L.canisterY + ry, L.canisterZ - 0.006 * S);
            packSwayPivot.add(band);
        }

        const beaconLens = markNamedPart(makeMesh(
            'canister_status_beacon',
            makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matCore
        ));
        beaconLens.position.set(L.canisterX, L.canisterY, L.canisterZ + L.rCanister + 0.002 * S);
        packSwayPivot.add(beaconLens);

        const carabiner = makeMesh(
            'canister_carabiner',
            makeTaperedTube([
                [L.canisterX - 0.016 * S, L.canisterY + L.canisterH * 0.52, L.canisterZ],
                [L.canisterX - 0.018 * S, L.canisterY + L.canisterH * 0.68, L.canisterZ],
                [L.canisterX + 0.018 * S, L.canisterY + L.canisterH * 0.68, L.canisterZ],
                [L.canisterX + 0.016 * S, L.canisterY + L.canisterH * 0.52, L.canisterZ]
            ], 0.0055 * S, 10, 6),
            matBrass
        );
        packSwayPivot.add(carabiner);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('ammo_draw', ammoStripPivot, [0, L.shellH + 0.012 * S, 0], [0, 0, 0], { accepts: ['projectile'] });
    addSocket('pouch_interior', packSwayPivot, [L.pouchX, L.pouchY + L.pouchH * 0.25, L.pouchZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_harness_back', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, L.mountPadZ],
        halfExtents: [L.mountPadW * 0.52, L.mountPadH * 0.52, 0.025 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_bandolier_sling', type: 'box', parentNode: packSwayPivot,
        center: [0.01 * S, -0.11 * S, 0.032 * S],
        rot: [0, 0, L.slingAngleZ],
        halfExtents: [L.slingLen * 0.52, L.slingW * 0.58, 0.034 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_ammo_pouch', type: 'box', parentNode: packSwayPivot,
        center: [L.pouchX, L.pouchY, L.pouchZ],
        halfExtents: [L.pouchW * 0.54, L.pouchH * 0.56, L.pouchD * 0.58],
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