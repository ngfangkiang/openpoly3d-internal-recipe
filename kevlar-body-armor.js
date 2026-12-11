// Asset: kevlar_body_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical Kevlar ballistic plate carrier with modular MOLLE pouches, hinged admin flap, sliding SAPI plate, and optional collar/deltoid armor kit.
// Conformed to canonical humanoid torso envelope via evalWearableClearance & createHumanoidTorsoSpec with zeroed rest-pose pivots.

export const meta = {
    id: 'kevlar_body_armor',
    name: 'Tactical Kevlar Body Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_pouch', 'modular_armor'],
    sceneTags: ['kevlar', 'body_armor', 'tactical', 'vest', 'wearable', 'military', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'tactical_black', 'desert_tan', 'swat_navy'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.20, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasArmorKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Plate Carrier', values: { colorway: 'ranger_olive', fitClearance: 1.05, pouchCount: 3, hasArmorKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Light Vest', values: { colorway: 'tactical_black', fitClearance: 0.95, pouchCount: 1, hasArmorKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Juggernaut Rig', values: { colorway: 'swat_navy', fitClearance: 1.20, pouchCount: 4, hasArmorKit: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open Pouch', values: { colorway: 'tactical_black', fitClearance: 1.05, pouchCount: 3, hasArmorKit: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Scout Carrier', values: { colorway: 'desert_tan', fitClearance: 1.00, pouchCount: 2, hasArmorKit: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'field_medic_backpack', 'ballistic_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch, makeTaperedTube,
        createHumanoidTorsoSpec, makeConformedGarmentShell,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'tactical_black', 'desert_tan', 'swat_navy'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.20, 1.05);
    const pouchCount = clampInt(options.pouchCount, 1, 4, 3);
    const hasArmorKit = options.hasArmorKit !== undefined ? Boolean(options.hasArmorKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, hasArmorKit, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { kevlar: '#4B5A43', plate: '#343D32', strap: '#6A5B43', hardware: '#4C545E', strobe: '#00E5FF', patchBg: '#2B3328', patchInk: '#E2C285' },
        tactical_black: { kevlar: '#30363F', plate: '#22272E', strap: '#454C57', hardware: '#8E99A6', strobe: '#FF3B6B', patchBg: '#1D2128', patchInk: '#EEF5FB' },
        desert_tan: { kevlar: '#B39972', plate: '#826C4E', strap: '#6E563B', hardware: '#4A4E54', strobe: '#FF9E2C', patchBg: '#5A462E', patchInk: '#FFF6E5' },
        swat_navy: { kevlar: '#2D3E58', plate: '#1E2A3D', strap: '#3E4B5E', hardware: '#B8C4D0', strobe: '#00E5FF', patchBg: '#192436', patchInk: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: hasArmorKit ? 2 : 1,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance
    });

    const torsoHalfW = (clr.torsoHalfW || 0.185) * fitClearance * S;
    const torsoHalfD = ((clr.torsoDepth || 0.25) * 0.5) * fitClearance * S;
    const torsoH = 0.52 * S;

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH,
        chestRx: torsoHalfW,
        chestRz: torsoHalfD,
        waistTuck: 0.88,
        hipFlare: 0.96
    });

    const chestSlice = torsoSpec.evalAtY(torsoH * 0.64);
    const waistSlice = torsoSpec.evalAtY(torsoH * 0.26);
    const vestCenterShiftY = -torsoH * 0.52;

    const L = strictLayout({
        S,
        fitClearance,
        pouchCount,
        hasArmorKit,
        torsoH,
        vestCenterShiftY,
        vestBotY: torsoH * 0.08,
        vestTopY: torsoH * 0.88,
        chestRx: chestSlice.rx,
        chestRz: chestSlice.rz,
        waistRx: waistSlice.rx,
        waistRz: waistSlice.rz,
        carrierThick: 0.024 * S,
        frontOuterZ: chestSlice.rz + 0.036 * S,
        rearOuterZ: -(chestSlice.rz + 0.036 * S),
        plateW: Math.min(0.27 * S, chestSlice.rx * 1.48),
        plateH: 0.31 * S,
        plateD: 0.028 * S,
        plateCenterY: vestCenterShiftY + torsoH * 0.50,
        shoulderSpanX: chestSlice.rx * 0.66,
        shoulderTopY: vestCenterShiftY + torsoH * 0.98,
        adminW: 0.145 * S,
        adminH: 0.088 * S,
        adminD: 0.034 * S,
        adminCenterY: vestCenterShiftY + torsoH * 0.69,
        adminHingeZ: chestSlice.rz + 0.064 * S,
        pouchRowY: vestCenterShiftY + torsoH * 0.27,
        pouchRowZ: waistSlice.rz + 0.056 * S,
        cummerbundH: 0.155 * S,
        cummerbundY: vestCenterShiftY + torsoH * 0.31,
        collarTopY: vestCenterShiftY + torsoH * 1.06,
        pauldronX: chestSlice.rx + 0.048 * S,
        pauldronY: vestCenterShiftY + torsoH * 0.84,
        rStrap: 0.012 * S,
        rAntenna: 0.004 * S,
        rRivet: 0.0055 * S
    });

    const matKevlar = makeMat('mat_kevlar_weave', 'primary_surface', {
        color: pal.kevlar, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matPlate = makeMat('mat_ballistic_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.62, metalness: 0.08,
        microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_molle_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'leather', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_tactical_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCeramic = makeMat('mat_ceramic_insert', 'stone_mineral', {
        color: '#464E59', roughness: 0.52, metalness: 0.16,
        microTexture: true, microKind: 'panel_lines'
    });
    const matStrobe = makeMat('mat_ir_strobe', 'emissive_core', {
        color: pal.strobe, roughness: 0.12, metalness: 0.12,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrontPatch = makeCanvasDecal('mat_velcro_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = Math.round(w * 0.028);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.34);
        ctx.lineTo(w * 0.38, h * 0.62);
        ctx.lineTo(w * 0.33, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.47);
        ctx.lineTo(w * 0.23, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEVLAR IV', w * 0.42, h * 0.40, w * 0.48);
        ctx.font = `600 ${Math.round(h * 0.19)}px monospace`;
        ctx.fillText('UNIT 07-A', w * 0.42, h * 0.67, w * 0.48);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02, transparent: false });

    const matBackPatch = makeCanvasDecal('mat_back_placard', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = Math.round(w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.fillStyle = pal.patchInk;
        ctx.font = `bold ${Math.round(h * 0.38)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TACTICAL', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = `600 ${Math.round(h * 0.22)}px monospace`;
        ctx.fillText('LEVEL IV-B', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_kevlar_weave) matByName.mat_kevlar_weave.color.set(p.kevlar);
        if (matByName.mat_ballistic_plate) matByName.mat_ballistic_plate.color.set(p.plate);
        if (matByName.mat_molle_strap) matByName.mat_molle_strap.color.set(p.strap);
        if (matByName.mat_tactical_hardware) matByName.mat_tactical_hardware.color.set(p.hardware);
        if (matByName.mat_ir_strobe) {
            matByName.mat_ir_strobe.color.set(p.strobe);
            setDayEmissive(matByName.mat_ir_strobe, p.strobe, 0.18);
            setNightEmissive(matByName.mat_ir_strobe, p.strobe, 1.45);
        }
    });

    const vestBody = markNamedPart(makeGroup('vest_body_group'));
    animGroup.add(vestBody);

    // 1. Conformed Kevlar Torso Carrier Shell
    const shellGeo = makeConformedGarmentShell(torsoSpec, L.vestBotY, L.vestTopY, {
        segY: 14, segA: 28, clearance: 0.010 * S, thickness: L.carrierThick, isArmorPlate: true
    });
    const vestShell = markNamedPart(makeMesh('kevlar_carrier_shell', shellGeo, matKevlar));
    vestShell.position.set(0, L.vestCenterShiftY, 0);
    vestBody.add(vestShell);

    // 2. Sculpted Front & Rear SAPI Ballistic Plate Bags (chamfered tactical hex profile)
    const halfPW = L.plateW * 0.5;
    const halfPH = L.plateH * 0.5;
    const sapiPts = [
        [-halfPW * 0.54, halfPH],
        [halfPW * 0.54, halfPH],
        [halfPW, halfPH * 0.42],
        [halfPW * 0.94, -halfPH * 0.86],
        [halfPW * 0.72, -halfPH],
        [-halfPW * 0.72, -halfPH],
        [-halfPW * 0.94, -halfPH * 0.86],
        [-halfPW, halfPH * 0.42]
    ];
    const frontBagGeo = makeBeveledExtrude(sapiPts, L.plateD, 0.008 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S });
    const frontBag = markNamedPart(makeMesh('front_sapi_carrier', frontBagGeo, matPlate));
    frontBag.position.set(0, L.plateCenterY, L.frontOuterZ);
    vestBody.add(frontBag);

    const rearBagGeo = makeBeveledExtrude(sapiPts, L.plateD, 0.008 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S });
    const rearBag = markNamedPart(makeMesh('rear_sapi_carrier', rearBagGeo, matPlate));
    rearBag.position.set(0, L.plateCenterY, L.rearOuterZ);
    vestBody.add(rearBag);

    // Rear ID Placard mounted on unobstructed outer rear plate face
    mountSurfaceDecal('rear_id_placard', rearBag, matBackPatch, [L.plateW * 0.62, L.plateH * 0.24], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.068 * S], conformToSurface: 'auto', parent: vestBody
    });

    // 3. Articulated Sliding Ceramic Trauma Plate (prismatic_slide)
    const plateSlidePivot = markNamedPart(mountPivotAtLocal('plate_slide_pivot', animGroup, [0, L.plateCenterY + 0.018 * S, L.frontOuterZ - 0.004 * S], {
        role: 'plate_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.085 * S] }, slideAxis: [0, 1, 0], defaultOpenRatio: openAmount
    }));
    const plateSlideOffset = makeOffsetGroup(plateSlidePivot, 'plate_slide_offset', [0, 0, 0], [0, openAmount * 0.062 * S, 0]);
    const insertPts = sapiPts.map(([px, py]) => [px * 0.84, py * 0.84]);
    const insertPlate = markNamedPart(makeMesh('ceramic_sapi_insert', makeBeveledExtrude(insertPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), matCeramic));
    const insertPullTab = makeMesh('sapi_pull_tab', makeRoundedBox(0.044 * S, 0.018 * S, 0.008 * S, 0.003 * S, 2, 2.3), matStrap);
    insertPullTab.position.set(0, halfPH * 0.86, 0.004 * S);
    plateSlideOffset.add(insertPlate, insertPullTab);

    // 4. Over-Shoulder Padded Carrier Straps + Quick-Release Buckles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const xStr = sgn * L.shoulderSpanX;
        const strapPts = [
            [xStr, L.plateCenterY + halfPH * 0.72, L.frontOuterZ - 0.002 * S],
            [xStr * 1.04, L.shoulderTopY - 0.012 * S, L.chestRz * 0.56],
            [xStr * 1.05, L.shoulderTopY + 0.018 * S, 0],
            [xStr * 1.04, L.shoulderTopY - 0.014 * S, -L.chestRz * 0.56],
            [xStr, L.plateCenterY + halfPH * 0.72, L.rearOuterZ + 0.002 * S]
        ];
        const shoulderStrap = markNamedPart(makeMesh(`shoulder_strap_${side}`, makeTaperedTube(strapPts, L.rStrap, 18, 8, {
            profile: 'strap', aspect: 2.6, normalHint: [0, 1, 0]
        }), matKevlar));
        vestBody.add(shoulderStrap);

        const padCover = makeMesh(`shoulder_pad_${side}`, makeRoundedBox(0.064 * S, 0.022 * S, 0.145 * S, 0.008 * S, 2, 2.4), matStrap);
        padCover.position.set(xStr * 1.04, L.shoulderTopY + 0.018 * S, 0);
        vestBody.add(padCover);

        const buckle = markNamedPart(makeMesh(`shoulder_buckle_${side}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.020 * S, 0.005 * S, 2, 2.3), matHardware));
        buckle.position.set(xStr, L.plateCenterY + halfPH * 0.86, L.frontOuterZ + 0.012 * S);
        buckle.rotation.x = -0.22;
        vestBody.add(buckle);

        const dRing = makeMesh(`shoulder_dring_${side}`, new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12), matHardware);
        dRing.position.set(xStr, L.plateCenterY + halfPH * 0.64, L.frontOuterZ + 0.018 * S);
        vestBody.add(dRing);
    }

    // 5. Side Wrap-Around MOLLE Cummerbunds & Webbing
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cummGeo = makeCurvedPatch(L.chestRz * 1.85, L.cummerbundH, 0.020 * S, 1.35, 0.15, { segX: 10, segY: 6 });
        const cumm = markNamedPart(makeMesh(`cummerbund_${side}`, cummGeo, matKevlar));
        cumm.position.set(sgn * (L.waistRx + 0.024 * S), L.cummerbundY, 0);
        cumm.rotation.y = sgn * Math.PI * 0.5;
        vestBody.add(cumm);

        for (let row = 0; row < 3; row++) {
            const wy = L.cummerbundY + (row - 1) * 0.042 * S;
            const molleSide = makeMesh(`cummerbund_molle_${side}_${row + 1}`, makeRoundedBox(0.010 * S, 0.016 * S, L.chestRz * 1.50, 0.003 * S, 2, 2.2), matStrap);
            molleSide.position.set(sgn * (L.waistRx + 0.038 * S), wy, 0);
            vestBody.add(molleSide);
        }

        const sideClasp = makeMesh(`cummerbund_clasp_${side}`, makeRoundedBox(0.024 * S, 0.056 * S, 0.026 * S, 0.005 * S, 2, 2.3), matHardware);
        sideClasp.position.set(sgn * (L.waistRx + 0.018 * S), L.cummerbundY, L.waistRz * 0.72);
        sideClasp.rotation.y = sgn * 0.55;
        vestBody.add(sideClasp);
    }

    // 6. Front Chest Recessed Admin Pouch + Hinged Lid (`flap_lid_pivot`)
    const adminBase = markNamedPart(makeMesh('chest_admin_bay', makeRecessedPanel(L.adminW, L.adminH, L.adminD, 0.012 * S, 0.020 * S, 0.004 * S, { face: '+z' }), matPlate));
    adminBase.position.set(0, L.adminCenterY, L.frontOuterZ + 0.020 * S);
    vestBody.add(adminBase);

    const mapCard = makeMesh('admin_map_card', makeRoundedBox(L.adminW * 0.62, L.adminH * 0.58, 0.005 * S, 0.0015 * S, 2, 2.2), matStrap);
    mapCard.position.set(-0.014 * S, L.adminCenterY - 0.003 * S, L.frontOuterZ + 0.024 * S);
    const tacPen = makeMesh('admin_tac_pen', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, L.adminH * 0.68, 8), matHardware);
    tacPen.position.set(L.adminW * 0.28, L.adminCenterY, L.frontOuterZ + 0.026 * S);
    vestBody.add(mapCard, tacPen);

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', animGroup, [0, L.adminCenterY + L.adminH * 0.44, L.adminHingeZ], {
        role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [-openAmount * (Math.PI * 0.52), 0, 0]);
    const flapLidMesh = markNamedPart(makeMesh('admin_flap_lid', makeRoundedBox(L.adminW + 0.008 * S, L.adminH * 0.92, 0.012 * S, 0.004 * S, 2, 2.3), matKevlar));
    flapLidMesh.position.set(0, -L.adminH * 0.42, 0.006 * S);
    const flapPull = makeMesh('admin_flap_pull', makeRoundedBox(0.028 * S, 0.016 * S, 0.008 * S, 0.003 * S, 2, 2.2), matStrap);
    flapPull.position.set(0, -L.adminH * 0.88, 0.010 * S);
    flapLidOffset.add(flapLidMesh, flapPull);

    mountSurfaceDecal('front_morale_patch', flapLidMesh, matFrontPatch, [L.adminW * 0.78, L.adminH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapLidOffset
    });

    // 7. Modular Front MOLLE Tactical Pouches (`pouchCount`: 1..4)
    const pouchW = (pouchCount === 4 ? 0.056 : 0.068) * S;
    const pouchH = 0.118 * S;
    const pouchD = 0.044 * S;
    const pouchGap = 0.012 * S;
    const totalPouchW = pouchCount * pouchW + (pouchCount - 1) * pouchGap;

    for (let i = 0; i < pouchCount; i++) {
        const px = -totalPouchW * 0.5 + pouchW * 0.5 + i * (pouchW + pouchGap);
        const curveBackZ = -Math.abs(px) * 0.12;
        const pGroup = makeGroup(`molle_pouch_${i + 1}`);
        pGroup.position.set(px, L.pouchRowY, L.pouchRowZ + curveBackZ);
        pGroup.rotation.y = (px / (L.waistRx + 0.05 * S)) * 0.24;

        const pBody = makeMesh(`pouch_body_${i + 1}`, makeRoundedBox(pouchW, pouchH, pouchD, 0.010 * S, 2, 2.4), matKevlar);
        const pFlap = makeMesh(`pouch_flap_${i + 1}`, makeRoundedBox(pouchW + 0.006 * S, pouchH * 0.44, pouchD + 0.008 * S, 0.008 * S, 2, 2.3), matStrap);
        pFlap.position.set(0, pouchH * 0.30, 0.003 * S);
        const pSnap = makeMesh(`pouch_snap_${i + 1}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.008 * S, 8), matHardware);
        pSnap.rotation.x = Math.PI * 0.5;
        pSnap.position.set(0, pouchH * 0.14, pouchD * 0.5 + 0.007 * S);
        const pBand = makeMesh(`pouch_band_${i + 1}`, makeRoundedBox(pouchW + 0.008 * S, 0.016 * S, pouchD + 0.006 * S, 0.003 * S, 2, 2.2), matPlate);
        pBand.position.set(0, -pouchH * 0.18, 0.002 * S);

        pGroup.add(pBody, pFlap, pSnap, pBand);
        vestBody.add(pGroup);
    }

    // 8. Rear Plate Carrier Webbing & Emergency Drag Handle (`back_34` polish)
    for (let r = 0; r < 3; r++) {
        const rearBar = makeMesh(`rear_molle_bar_${r + 1}`, makeRoundedBox(L.plateW * 0.78, 0.016 * S, 0.010 * S, 0.003 * S, 2, 2.2), matStrap);
        rearBar.position.set(0, L.plateCenterY - 0.08 * S + r * 0.044 * S, L.rearOuterZ - 0.016 * S);
        vestBody.add(rearBar);
    }
    const dragHandle = markNamedPart(makeMesh('rear_drag_handle', makeTaperedTube([
        [-0.052 * S, L.plateCenterY + halfPH * 0.76, L.rearOuterZ - 0.006 * S],
        [-0.036 * S, L.plateCenterY + halfPH * 0.84, L.rearOuterZ - 0.036 * S],
        [0.036 * S, L.plateCenterY + halfPH * 0.84, L.rearOuterZ - 0.036 * S],
        [0.052 * S, L.plateCenterY + halfPH * 0.76, L.rearOuterZ - 0.006 * S]
    ], 0.009 * S, 12, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }), matStrap));
    vestBody.add(dragHandle);

    // 9. Optional Heavy Armor Kit: Ballistic Collar/Throat Guard, Articulated Deltoid Pauldrons, Rear Hydration Pack
    if (hasArmorKit) {
        const collarBack = markNamedPart(makeMesh('ballistic_collar_yoke', makeCurvedPatch(L.chestRx * 1.48, 0.082 * S, 0.020 * S, 2.4, 0.25, { segX: 12, segY: 5 }), matKevlar));
        collarBack.position.set(0, L.collarTopY - 0.025 * S, -L.chestRz * 0.56);
        collarBack.rotation.y = Math.PI;
        vestBody.add(collarBack);

        const throatGuard = markNamedPart(makeMesh('ballistic_throat_guard', makeCurvedPatch(0.155 * S, 0.068 * S, 0.018 * S, 1.9, 0.20, { segX: 10, segY: 5 }), matPlate));
        throatGuard.position.set(0, L.collarTopY - 0.042 * S, L.frontOuterZ - 0.012 * S);
        throatGuard.rotation.x = -0.18;
        vestBody.add(throatGuard);

        const hydroPack = markNamedPart(makeMesh('rear_hydration_pack', makeRoundedBox(L.plateW * 0.68, L.plateH * 0.62, 0.064 * S, 0.016 * S, 2, 2.4), matKevlar));
        hydroPack.position.set(0, L.plateCenterY - 0.018 * S, L.rearOuterZ - 0.042 * S);
        const hydroCap = makeMesh('hydration_top_cap', makeRoundedBox(L.plateW * 0.56, 0.026 * S, 0.052 * S, 0.008 * S, 2, 2.3), matPlate);
        hydroCap.position.set(0, L.plateCenterY + L.plateH * 0.28, L.rearOuterZ - 0.042 * S);
        const hydroHose = makeMesh('hydration_hose', makeTaperedTube([
            [-0.045 * S, L.plateCenterY + L.plateH * 0.26, L.rearOuterZ - 0.044 * S],
            [-L.shoulderSpanX * 1.06, L.shoulderTopY + 0.036 * S, -0.02 * S],
            [-L.shoulderSpanX * 1.02, L.shoulderTopY + 0.012 * S, L.frontOuterZ + 0.014 * S],
            [-L.shoulderSpanX * 0.94, L.adminCenterY + 0.02 * S, L.frontOuterZ + 0.026 * S]
        ], 0.007 * S, 16, 6), matPlate);
        vestBody.add(hydroPack, hydroCap, hydroHose);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, [sgn * L.pauldronX, L.pauldronY, 0], {
                role: 'shoulder_guard', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 42] } : { z: [-42, 8] }
            }));
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, [0, 0, sgn * 0.16]);
            const deltoidGeo = makeCurvedPatch(0.145 * S, 0.148 * S, 0.020 * S, 1.75, 0.65, { segX: 10, segY: 6, oval: 0.35 });
            const deltoid = makeMesh(`deltoid_guard_${side}`, deltoidGeo, matKevlar);
            deltoid.position.set(sgn * 0.018 * S, -0.046 * S, 0);
            deltoid.rotation.y = sgn * Math.PI * 0.5;
            const deltoidTrim = makeMesh(`deltoid_trim_${side}`, makeRoundedBox(0.014 * S, 0.024 * S, 0.095 * S, 0.004 * S, 2, 2.2), matStrap);
            deltoidTrim.position.set(sgn * 0.032 * S, -0.088 * S, 0);
            pOffset.add(deltoid, deltoidTrim);

            addCollider({
                name: `col_pauldron_${side}`, type: 'box', parentNode: pPivot,
                center: [sgn * 0.02 * S, -0.05 * S, 0],
                halfExtents: [0.035 * S, 0.08 * S, 0.075 * S], layer: 'equipment'
            });
        }
    }

    // 10. Asymmetric Narrative Focal Accents (Left PTT Radio + Antenna; Right IR Strobe + Chem-Light; Left Side Carabiner)
    const radioX = L.shoulderSpanX * 0.94;
    const radioY = L.adminCenterY + 0.022 * S;
    const radioZ = L.frontOuterZ + 0.026 * S;
    const pttRadio = markNamedPart(makeMesh('tactical_ptt_radio', makeRoundedBox(0.038 * S, 0.064 * S, 0.026 * S, 0.006 * S, 2, 2.3), matPlate));
    pttRadio.position.set(radioX, radioY, radioZ);
    pttRadio.rotation.z = -0.06 + (rand() - 0.5) * 0.05;
    const pttButton = makeMesh('ptt_button', makeRoundedBox(0.022 * S, 0.026 * S, 0.008 * S, 0.002 * S, 2, 2.2), matHardware);
    pttButton.position.set(radioX, radioY, radioZ + 0.014 * S);
    const whipAntenna = makeMesh('radio_whip_antenna', makeTaperedTube([
        [radioX + 0.010 * S, radioY + 0.028 * S, radioZ],
        [radioX + 0.018 * S, radioY + 0.115 * S, radioZ - 0.012 * S],
        [radioX + 0.026 * S, radioY + 0.195 * S, radioZ - 0.030 * S]
    ], [L.rAntenna * 1.4, L.rAntenna * 0.7], 10, 6), matHardware);
    vestBody.add(pttRadio, pttButton, whipAntenna);

    const strobeX = -L.shoulderSpanX * 0.92;
    const strobeY = L.adminCenterY + 0.026 * S;
    const strobeZ = L.frontOuterZ + 0.024 * S;
    const strobeBase = markNamedPart(makeMesh('ir_strobe_housing', makeRoundedBox(0.034 * S, 0.044 * S, 0.020 * S, 0.005 * S, 2, 2.3), matHardware));
    strobeBase.position.set(strobeX, strobeY, strobeZ);
    const strobeLens = markNamedPart(makeMesh('ir_strobe_lens', makeRoundedBox(0.022 * S, 0.020 * S, 0.014 * S, 0.006 * S, 2, 2.5), matStrobe, false));
    strobeLens.position.set(strobeX, strobeY + 0.004 * S, strobeZ + 0.011 * S);
    const chemStick = makeMesh('tactical_chem_stick', makeTaperedTube([
        [strobeX - 0.012 * S, L.pouchRowY + 0.045 * S, L.pouchRowZ + 0.016 * S],
        [strobeX - 0.024 * S, L.pouchRowY - 0.038 * S, L.pouchRowZ + 0.018 * S]
    ], 0.0065 * S, 8, 8), matStrobe, false);
    vestBody.add(strobeBase, strobeLens, chemStick);

    const carabiner = makeMesh('side_carabiner', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matHardware);
    carabiner.position.set(L.waistRx + 0.042 * S, L.cummerbundY - 0.045 * S, 0.045 * S);
    carabiner.rotation.y = Math.PI * 0.45;
    vestBody.add(carabiner);

    // 11. Standard Sockets & Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('shoulder_mount_r', animGroup, [-L.shoulderSpanX, L.shoulderTopY + 0.03 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('belt_pouch_l', animGroup, [L.waistRx + 0.042 * S, L.cummerbundY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_vest_core', type: 'box', parentNode: animGroup,
        center: [0, L.plateCenterY, 0],
        halfExtents: [L.chestRx + 0.045 * S, L.torsoH * 0.46, L.chestRz + 0.075 * S],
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