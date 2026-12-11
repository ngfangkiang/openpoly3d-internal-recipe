// Asset: tactical_hydration_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical 3.0L Hydration Pack · Host-Envelope Conformed Back Mount · Articulated Lid & Bladder Cartridge
export const meta = {
    id: 'tactical_hydration_pack',
    name: 'Tactical Hydration Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'sliding_reservoir'],
    sceneTags: ['backpack', 'hydration', 'tactical', 'military', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_coyote', 'stealth_ops', 'rescue_amber'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        capacityRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger 3L Assault', values: { colorway: 'ranger_olive', strapMode: 'worn', hasSideGear: true, capacityRatio: 1.0, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Compact Tucked', values: { colorway: 'stealth_ops', strapMode: 'tucked', hasSideGear: false, capacityRatio: 0.85, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Desert Expedition Max', values: { colorway: 'desert_coyote', strapMode: 'worn', hasSideGear: true, capacityRatio: 1.25, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open Bay', values: { colorway: 'stealth_ops', strapMode: 'worn', hasSideGear: true, capacityRatio: 1.05, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Stowed', values: { colorway: 'rescue_amber', strapMode: 'tucked', hasSideGear: true, capacityRatio: 1.15, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_flip_goggles', 'molle_ammo_quiver', 'field_medic_vest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_coyote', 'stealth_ops', 'rescue_amber'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const capacityRatio = clamp(options.capacityRatio, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, hasSideGear, capacityRatio, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { fabric: '#4B5D44', trim: '#2E362C', mesh: '#3A4138', hardware: '#B8C4D0', brass: '#D4A24C', bladder: '#2F8CD6', glow: '#00E5FF', patchBg: '#323D2E', patchInk: '#E8E2C8' },
        desert_coyote: { fabric: '#A6885E', trim: '#634E34', mesh: '#524331', hardware: '#464C54', brass: '#D4A24C', bladder: '#2E86B8', glow: '#FF9E2C', patchBg: '#5C4A33', patchInk: '#FFF6E5' },
        stealth_ops: { fabric: '#363C45', trim: '#22262C', mesh: '#2A2F37', hardware: '#8F9AA6', brass: '#C99642', bladder: '#266FA8', glow: '#00E5FF', patchBg: '#1E2228', patchInk: '#9CEBFF' },
        rescue_amber: { fabric: '#C95A2B', trim: '#383E46', mesh: '#2D3239', hardware: '#C4CDD6', brass: '#D4A24C', bladder: '#2F9CD6', glow: '#FF9E2C', patchBg: '#2B3038', patchInk: '#FFE4A0' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const packW = 0.275 * S;
    const packH = 0.44 * S * (0.92 + 0.08 * capacityRatio);
    const packD = 0.132 * S * capacityRatio;
    const backPadD = 0.024 * S;
    const swayY = packH * 0.34;
    const swayZ = Math.max(0.004 * S, (clr.mountZ || 0) * S) + backPadD;

    const L = strictLayout({
        S,
        packW,
        packHalfW: packW * 0.5,
        packH,
        packHalfH: packH * 0.5,
        packD,
        backPadD,
        swayY,
        swayZ,
        packMidY: -swayY,
        packTopY: packH * 0.5 - swayY,
        packBotY: -packH * 0.5 - swayY,
        packCenterZ: packD * 0.5 - 0.006 * S,
        rHose: 0.0115 * S,
        rCap: 0.036 * S,
        rCanister: 0.028 * S,
        rStrobe: 0.012 * S,
        rValve: 0.014 * S
    });

    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.60, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matMeshPad = makeMat('mat_mesh_pad', 'cloth_accent', {
        color: pal.mesh, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHose = makeMat('mat_hose_sleeve', 'cloth_accent', {
        color: pal.trim, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
    });
    const matBladder = makeMat('mat_bladder_poly', 'secondary_trim', {
        color: pal.bladder, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#A8E4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36,
        side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matGlow = makeMat('mat_status_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.glow;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.22);
        ctx.quadraticCurveTo(w * 0.30, h * 0.56, w * 0.20, h * 0.74);
        ctx.quadraticCurveTo(w * 0.10, h * 0.56, w * 0.20, h * 0.22);
        ctx.fill();
        ctx.fillStyle = pal.patchInk;
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('H2O // 3.0L', w * 0.35, h * 0.40, w * 0.58);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('PRESSURIZED SPEC-05', w * 0.35, h * 0.68, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.fabric);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_mesh_pad) matByName.mat_mesh_pad.color.set(p.mesh);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
        if (matByName.mat_hose_sleeve) matByName.mat_hose_sleeve.color.set(p.trim);
        if (matByName.mat_bladder_poly) matByName.mat_bladder_poly.color.set(p.bladder);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_status_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_status_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Back-Mount Ergonomic Frame & Air-Mesh Pads (Static on animGroup, z >= 0) ----
    const backPlate = markNamedPart(makeMesh(
        'back_frame_plate',
        makeRoundedBox(L.packW * 0.90, L.packH * 0.92, L.backPadD * 0.72, 0.012 * S, 2, 2.4),
        matTrim
    ));
    backPlate.position.set(0, 0, L.swayZ - L.backPadD * 0.38);
    animGroup.add(backPlate);

    const padOffsets = [
        [-L.packHalfW * 0.44, L.packH * 0.18, L.packW * 0.34, L.packH * 0.36],
        [L.packHalfW * 0.44, L.packH * 0.18, L.packW * 0.34, L.packH * 0.36],
        [0, -L.packH * 0.24, L.packW * 0.78, L.packH * 0.28]
    ];
    for (const [idx, [px, py, pw, ph]] of padOffsets.entries()) {
        const pad = makeMesh(
            `back_airmesh_pad_${idx + 1}`,
            makeRoundedBox(pw, ph, L.backPadD * 0.62, 0.011 * S, 2, 2.5),
            matMeshPad
        );
        pad.position.set(px, py, L.swayZ - L.backPadD * 0.62);
        animGroup.add(pad);
    }

    // ---- 2. Host-Envelope-Conformed Shoulder Straps (worn) or Stowed Clips (tucked) ----
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const topAnchor = [sgn * L.packHalfW * 0.64, L.packH * 0.36, L.swayZ - L.backPadD * 0.22];
        const botAnchor = [sgn * L.packHalfW * 0.80, -L.packH * 0.36, L.swayZ - L.backPadD * 0.22];

        const topYoke = makeMesh(`strap_yoke_top_${tag}`, makeRoundedBox(0.052 * S, 0.040 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim);
        topYoke.position.set(topAnchor[0], topAnchor[1], topAnchor[2] + 0.004 * S);
        const topRing = makeMesh(`strap_dring_top_${tag}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.3), matHardware);
        topRing.position.set(topAnchor[0], topAnchor[1] - 0.012 * S, topAnchor[2] + 0.010 * S);
        const botBuckle = makeMesh(`strap_buckle_bot_${tag}`, makeRoundedBox(0.044 * S, 0.032 * S, 0.020 * S, 0.006 * S, 2, 2.4), matHardware);
        botBuckle.position.set(botAnchor[0], botAnchor[1], botAnchor[2] + 0.004 * S);
        animGroup.add(topYoke, topRing, botBuckle);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(clr, topAnchor, botAnchor, {
                mode: 'over_shoulder',
                clearance: 0.018 * S,
                strapWidth: 0.042 * S,
                strapThick: 0.011 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matMeshPad));
            animGroup.add(strapMesh);
        } else {
            const tuckedPts = [
                [topAnchor[0], topAnchor[1], topAnchor[2] + 0.008 * S],
                [sgn * L.packHalfW * 0.72, L.packH * 0.14, L.swayZ + 0.008 * S],
                [sgn * L.packHalfW * 0.78, -L.packH * 0.12, L.swayZ + 0.008 * S],
                [botAnchor[0], botAnchor[1], botAnchor[2] + 0.008 * S]
            ];
            const tuckedStrap = makeMesh(
                `tucked_strap_${tag}`,
                makeTaperedTube(tuckedPts, 0.012 * S, 12, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] }),
                matMeshPad
            );
            animGroup.add(tuckedStrap);
        }
        void idx;
    }

    // ---- 3. Primary Swaying Pack Body (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainHull = markNamedPart(makeMesh(
        'pack_main_hull',
        makeRoundedBox(L.packW, L.packH * 0.88, L.packD, 0.026 * S, 3, 2.45, 0.92),
        matFabric
    ));
    mainHull.position.set(0, L.packMidY - L.packH * 0.04, L.packCenterZ);
    packSwayPivot.add(mainHull);

    const topBayHousing = makeMesh(
        'pack_top_bay',
        makeRecessedPanel(L.packW * 0.84, 0.068 * S, L.packD * 0.82, 0.018 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    topBayHousing.position.set(0, L.packTopY - 0.040 * S, L.packCenterZ);
    packSwayPivot.add(topBayHousing);

    const botArmoredBoot = makeMesh(
        'pack_bottom_boot',
        makeRoundedBox(L.packW * 1.03, L.packH * 0.17, L.packD * 1.04, 0.020 * S, 2, 2.4),
        matTrim
    );
    botArmoredBoot.position.set(0, L.packBotY + L.packH * 0.08, L.packCenterZ);
    packSwayPivot.add(botArmoredBoot);

    const dragHandlePts = [
        [-0.056 * S, L.packTopY - 0.018 * S, 0.020 * S],
        [-0.048 * S, L.packTopY + 0.036 * S, 0.018 * S],
        [0, L.packTopY + 0.044 * S, 0.016 * S],
        [0.048 * S, L.packTopY + 0.036 * S, 0.018 * S],
        [0.056 * S, L.packTopY - 0.018 * S, 0.020 * S]
    ];
    const dragHandle = markNamedPart(makeMesh(
        'top_drag_handle',
        makeTaperedTube(dragHandlePts, 0.010 * S, 14, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1] }),
        matTrim
    ));
    packSwayPivot.add(dragHandle);

    // ---- 4. Sliding Bladder Reservoir Cartridge (pouch_slide_pivot) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.packTopY - 0.032 * S, L.packCenterZ], {
        role: 'pouch_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.095 * S] }, defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        rot: [0, 0, 0], pos: [0, openAmount * 0.075 * S, 0]
    });

    const bladderBody = markNamedPart(makeMesh(
        'hydration_bladder_core',
        makeRoundedBox(L.packW * 0.62, 0.088 * S, L.packD * 0.56, 0.018 * S, 2, 2.5),
        matBladder
    ));
    bladderBody.position.set(0, -0.028 * S, 0);
    pouchSlideOffset.add(bladderBody);

    const capProfile = [
        [0, 0], [L.rCap * 0.85, 0], [L.rCap * 0.85, 0.012 * S],
        [L.rCap, 0.014 * S], [L.rCap, 0.030 * S], [L.rCap * 0.86, 0.034 * S], [0, 0.034 * S]
    ];
    const fillCap = makeMesh('bladder_fill_cap', makeLatheProfile(capProfile, 16), matHardware);
    fillCap.position.set(0, 0.010 * S, 0);
    const fillCapRing = makeMesh('bladder_cap_ring', makeRoundedBox(L.rCap * 1.4, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.3), matBrass);
    fillCapRing.position.set(0, 0.044 * S, 0);
    pouchSlideOffset.add(fillCap, fillCapRing);

    // ---- 5. Hinged Top Flap Lid (flap_lid_pivot at upper-rear rim) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.packTopY - 0.004 * S, 0.018 * S], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.52), 0, 0]
    });

    const lidCap = markNamedPart(makeMesh(
        'flap_lid_shell',
        makeRoundedBox(L.packW * 0.96, 0.046 * S, L.packD + 0.006 * S, 0.016 * S, 2, 2.5),
        matFabric
    ));
    lidCap.position.set(0, 0.016 * S, L.packD * 0.46);
    const lidVisorLip = makeMesh(
        'flap_lid_front_lip',
        makeRoundedBox(L.packW * 0.88, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    lidVisorLip.position.set(0, -0.016 * S, L.packD - 0.004 * S);
    const lidTopTrim = makeMesh(
        'flap_lid_top_rib',
        makeRoundedBox(L.packW * 0.52, 0.016 * S, L.packD * 0.62, 0.006 * S, 2, 2.4),
        matTrim
    );
    lidTopTrim.position.set(0, 0.038 * S, L.packD * 0.44);
    flapLidOffset.add(lidCap, lidVisorLip, lidTopTrim);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const buckleTongue = makeMesh(
            `lid_buckle_tongue_${tag}`,
            makeRoundedBox(0.034 * S, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matHardware
        );
        buckleTongue.position.set(sgn * L.packHalfW * 0.52, -0.038 * S, L.packD + 0.004 * S);
        flapLidOffset.add(buckleTongue);
        void idx;
    }

    // ---- 6. Front Outer Tactical Face: Morale Patch, Lower Pocket, MOLLE & Bungee ----
    const frontFaceZ = L.packCenterZ + L.packD * 0.5;
    const patchPlate = markNamedPart(makeMesh(
        'front_patch_panel',
        makeRoundedBox(L.packW * 0.68, 0.078 * S, 0.016 * S, 0.005 * S, 2, 2.3),
        matTrim
    ));
    patchPlate.position.set(0, L.packMidY + L.packH * 0.14, frontFaceZ + 0.004 * S);
    packSwayPivot.add(patchPlate);

    mountSurfaceDecal('decal_unit_patch', patchPlate, matPatchDecal, [L.packW * 0.60, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const lowerPocket = markNamedPart(makeMesh(
        'front_compression_pocket',
        makeRoundedBox(L.packW * 0.84, L.packH * 0.42, 0.048 * S, 0.016 * S, 2, 2.45),
        matFabric
    ));
    lowerPocket.position.set(0, L.packMidY - L.packH * 0.18, frontFaceZ + 0.018 * S);
    packSwayPivot.add(lowerPocket);

    const pocketFrontZ = frontFaceZ + 0.042 * S;
    for (let row = 0; row < 3; row++) {
        const wy = L.packMidY - L.packH * (0.08 + row * 0.095);
        const molleBar = makeMesh(
            `front_molle_strip_${row + 1}`,
            makeRoundedBox(L.packW * 0.72, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        molleBar.position.set(0, wy, pocketFrontZ + 0.002 * S);
        packSwayPivot.add(molleBar);
    }

    const bungeePts = [
        [-L.packHalfW * 0.56, L.packMidY - L.packH * 0.05, pocketFrontZ + 0.008 * S],
        [L.packHalfW * 0.56, L.packMidY - L.packH * 0.14, pocketFrontZ + 0.014 * S],
        [-L.packHalfW * 0.56, L.packMidY - L.packH * 0.24, pocketFrontZ + 0.014 * S],
        [L.packHalfW * 0.56, L.packMidY - L.packH * 0.31, pocketFrontZ + 0.008 * S]
    ];
    const bungeeCord = makeMesh('front_bungee_lacing', makeTaperedTube(bungeePts, 0.0055 * S, 18, 6), matBrass);
    packSwayPivot.add(bungeeCord);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const buckleSocket = makeMesh(
            `front_buckle_socket_${tag}`,
            makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.3),
            matTrim
        );
        buckleSocket.position.set(sgn * L.packHalfW * 0.52, L.packTopY - 0.064 * S, frontFaceZ + 0.006 * S);
        packSwayPivot.add(buckleSocket);
    }

    // ---- 7. Right Flank (+X): Braided Hydration Hose, Bulkhead Gland & Bite Valve ----
    const glandProfile = [
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S],
        [0.015 * S, 0.016 * S], [0.015 * S, 0.026 * S], [0, 0.026 * S]
    ];
    const hoseGland = makeMesh('hose_bulkhead_gland', makeLatheProfile(glandProfile, 12), matBrass);
    hoseGland.rotation.z = -Math.PI * 0.5;
    hoseGland.position.set(L.packHalfW - 0.008 * S, L.packTopY - 0.072 * S, L.packCenterZ + 0.010 * S);
    packSwayPivot.add(hoseGland);

    const hosePts = [
        [L.packHalfW + 0.010 * S, L.packTopY - 0.072 * S, L.packCenterZ + 0.010 * S],
        [L.packHalfW + 0.048 * S, L.packTopY - 0.030 * S, L.packCenterZ + 0.028 * S],
        [L.packHalfW + 0.056 * S, L.packMidY + 0.020 * S, L.packCenterZ + 0.044 * S],
        [L.packHalfW + 0.038 * S, L.packMidY - 0.095 * S, L.packCenterZ + 0.036 * S],
        [L.packHalfW + 0.026 * S, L.packMidY - 0.145 * S, L.packCenterZ + 0.058 * S]
    ];
    const drinkHose = markNamedPart(makeMesh('hydration_drink_hose', makeTaperedTube(hosePts, L.rHose, 20, 8), matHose));
    packSwayPivot.add(drinkHose);

    const keeperClip = makeMesh('hose_keeper_clip', makeRoundedBox(0.034 * S, 0.028 * S, 0.030 * S, 0.006 * S, 2, 2.3), matHardware);
    keeperClip.position.set(L.packHalfW + 0.036 * S, L.packMidY - 0.088 * S, L.packCenterZ + 0.034 * S);
    const keeperBridge = makeStrutBetween(
        'hose_keeper_bridge',
        [L.packHalfW - 0.010 * S, L.packMidY - 0.088 * S, L.packCenterZ + 0.030 * S],
        [L.packHalfW + 0.036 * S, L.packMidY - 0.088 * S, L.packCenterZ + 0.034 * S],
        0.009 * S, matTrim, { embed: 0.008 * S, parent: packSwayPivot }
    );
    void keeperBridge;

    const valveBody = markNamedPart(makeMesh(
        'hose_bite_valve',
        makeRoundedBox(0.024 * S, 0.042 * S, 0.034 * S, 0.008 * S, 2, 2.5),
        matBladder
    ));
    valveBody.position.set(L.packHalfW + 0.026 * S, L.packMidY - 0.156 * S, L.packCenterZ + 0.068 * S);
    valveBody.rotation.x = 0.35;
    const valveCollar = makeMesh('hose_valve_collar', makeRoundedBox(0.028 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.4), matBrass);
    valveCollar.position.set(L.packHalfW + 0.026 * S, L.packMidY - 0.138 * S, L.packCenterZ + 0.058 * S);
    packSwayPivot.add(keeperClip, valveBody, valveCollar);

    // ---- 8. Left Flank (-X): Fluid Level Sight Gauge + Optional Asymmetric Side Gear ----
    const gaugeHousing = markNamedPart(makeMesh(
        'fluid_gauge_housing',
        makeRecessedPanel(0.028 * S, 0.155 * S, 0.048 * S, 0.009 * S, 0.016 * S, 0.004 * S, { upAxis: '-x' }),
        matTrim
    ));
    gaugeHousing.position.set(-L.packHalfW - 0.006 * S, L.packMidY + 0.055 * S, L.packCenterZ + 0.006 * S);
    packSwayPivot.add(gaugeHousing);

    const gaugeFluidBar = makeMesh(
        'fluid_level_bar',
        makeRoundedBox(0.010 * S, 0.105 * S, 0.022 * S, 0.004 * S, 2, 2.3),
        matGlow, false
    );
    gaugeFluidBar.position.set(-L.packHalfW - 0.012 * S, L.packMidY + 0.042 * S, L.packCenterZ + 0.006 * S);
    const gaugeGlassPane = makeMesh(
        'fluid_gauge_glass',
        makeRoundedBox(0.006 * S, 0.132 * S, 0.030 * S, 0.002 * S, 2, 2.2),
        matGlass, false
    );
    gaugeGlassPane.position.set(-L.packHalfW - 0.018 * S, L.packMidY + 0.055 * S, L.packCenterZ + 0.006 * S);
    packSwayPivot.add(gaugeFluidBar, gaugeGlassPane);

    if (hasSideGear) {
        const filterCanProfile = [
            [0, 0], [L.rCanister, 0], [L.rCanister, 0.118 * S],
            [L.rCanister * 0.78, 0.128 * S], [L.rCanister * 0.78, 0.144 * S], [0, 0.144 * S]
        ];
        const filterCanister = markNamedPart(makeMesh('side_filter_canister', makeLatheProfile(filterCanProfile, 14), matHardware));
        filterCanister.position.set(-L.packHalfW - L.rCanister * 0.85, L.packMidY - 0.145 * S, L.packCenterZ - 0.006 * S);
        filterCanister.rotation.z = (rand() - 0.5) * 0.04;
        const filterBand = makeMesh('side_filter_band', makeRoundedBox(L.rCanister * 2.2, 0.030 * S, L.rCanister * 2.1, 0.006 * S, 2, 2.3), matTrim);
        filterBand.position.set(-L.packHalfW - L.rCanister * 0.72, L.packMidY - 0.075 * S, L.packCenterZ - 0.006 * S);
        packSwayPivot.add(filterCanister, filterBand);

        const strobeBase = makeMesh('side_strobe_mount', makeRoundedBox(0.026 * S, 0.036 * S, 0.030 * S, 0.006 * S, 2, 2.4), matTrim);
        strobeBase.position.set(-L.packHalfW - 0.006 * S, L.packTopY - 0.052 * S, L.packCenterZ - 0.016 * S);
        const strobeDome = makeMesh(
            'side_strobe_beacon',
            makeLatheProfile([[0, 0], [L.rStrobe, 0], [L.rStrobe * 0.85, 0.016 * S], [0, 0.022 * S]], 12),
            matGlow, false
        );
        strobeDome.rotation.z = Math.PI * 0.5;
        strobeDome.position.set(-L.packHalfW - 0.016 * S, L.packTopY - 0.052 * S, L.packCenterZ - 0.016 * S);
        packSwayPivot.add(strobeBase, strobeDome);

        const carabinerPts = [
            [L.packHalfW + 0.002 * S, L.packMidY + 0.085 * S, frontFaceZ - 0.014 * S],
            [L.packHalfW + 0.030 * S, L.packMidY + 0.075 * S, frontFaceZ - 0.010 * S],
            [L.packHalfW + 0.028 * S, L.packMidY + 0.026 * S, frontFaceZ - 0.010 * S],
            [L.packHalfW + 0.002 * S, L.packMidY + 0.036 * S, frontFaceZ - 0.014 * S],
            [L.packHalfW + 0.002 * S, L.packMidY + 0.085 * S, frontFaceZ - 0.014 * S]
        ];
        const carabiner = makeMesh('side_carabiner_clip', makeTaperedTube(carabinerPts, 0.0045 * S, 14, 6), matBrass);
        packSwayPivot.add(carabiner);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', packSwayPivot, [0, L.packTopY + 0.038 * S, L.packCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('belt_pouch_l', packSwayPivot, [-L.packHalfW - 0.022 * S, L.packMidY - 0.075 * S, L.packCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([backPlate], { name: 'col_back_frame', type: 'box', parentNode: animGroup, pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider([mainHull, lowerPocket, botArmoredBoot], { name: 'col_pack_body', type: 'box', parentNode: packSwayPivot, pad: 0.010 * S, layer: 'equipment' });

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