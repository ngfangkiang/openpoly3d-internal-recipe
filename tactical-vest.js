// Asset: tactical_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_vest',
    name: 'Tactical Plate Carrier Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_pouches', 'modular_molle'],
    sceneTags: ['tactical', 'vest', 'armor', 'wearable', 'military', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'swat_obsidian', 'desert_tan'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.95, max: 1.18, step: 0.02 },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCommsRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Plate Carrier', values: { colorway: 'ranger_olive', fitClearance: 1.04, pauldronsTier: 2, openAmount: 0.0, hasCommsRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Vis Slick Vest', values: { colorway: 'swat_obsidian', fitClearance: 0.96, pauldronsTier: 1, openAmount: 0.0, hasCommsRig: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Breacher Rig', values: { colorway: 'desert_tan', fitClearance: 1.16, pauldronsTier: 3, openAmount: 0.6, hasCommsRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Recon', values: { colorway: 'swat_obsidian', fitClearance: 1.06, pauldronsTier: 2, openAmount: 0.4, hasCommsRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Assault Open', values: { colorway: 'desert_tan', fitClearance: 1.02, pauldronsTier: 1, openAmount: 1.0, hasCommsRig: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_tactical_goggles', 'assault_daypack', 'tactical_carbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'swat_obsidian', 'desert_tan'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCommsRig = options.hasCommsRig !== undefined ? Boolean(options.hasCommsRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pauldronsTier, openAmount, hasCommsRig, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#4B5A43', trim: '#343D2F', plate: '#2E342D', hardware: '#485058', accent: '#C8A35F', beacon: '#00E5FF', patchBg: '#2A3327', patchFg: '#E2D3A8' },
        swat_obsidian: { cordura: '#2D323A', trim: '#1F2329', plate: '#3A414A', hardware: '#8A96A3', accent: '#C93B4B', beacon: '#00E5FF', patchBg: '#1C2026', patchFg: '#D8E2EC' },
        desert_tan: { cordura: '#B59B74', trim: '#856E4D', plate: '#6E5A3E', hardware: '#4A4640', accent: '#D4A24C', beacon: '#FF9E2C', patchBg: '#5C4B33', patchFg: '#FFF3DC' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance });

    const torsoHalfW = (clr.torsoHalfW || 0.19) * S * fitClearance;
    const torsoHalfD = ((clr.torsoDepth || 0.24) * 0.5) * S * fitClearance;
    const plateThick = 0.036 * S;
    const frontZ = torsoHalfD + 0.028 * S;
    const rearZ = -(torsoHalfD + 0.028 * S);

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoHalfD,
        plateW: Math.min(torsoHalfW * 1.62, 0.34 * S),
        plateH: 0.42 * S,
        plateThick,
        frontZ,
        rearZ,
        frontOutZ: frontZ + plateThick * 0.5,
        rearOutZ: rearZ - plateThick * 0.5,
        sideX: torsoHalfW + 0.022 * S,
        cummH: 0.145 * S,
        cummY: -0.078 * S,
        shoulderLiftY: 0.248 * S + (pauldronsTier - 1) * 0.018 * S,
        magY: -0.106 * S,
        magTopY: -0.036 * S,
        adminY: 0.072 * S,
        adminTopY: 0.122 * S,
        rearPackY: -0.018 * S,
        rearPackZ: rearZ - plateThick * 0.5 - 0.034 * S
    });

    const matCordura = makeMat('mat_vest_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_vest_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matPlate = makeMat('mat_vest_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.50, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_vest_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_vest_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matMedRed = makeMat('mat_vest_medred', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.74, metalness: 0.02, microKind: 'cloth'
    });
    const matBeacon = makeMat('mat_vest_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.12,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalPatch = makeCanvasDecal('mat_decal_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchFg;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(22, 22, 46, h - 44);
        ctx.fillStyle = pal.patchFg;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-01', 82, h * 0.40, w - 102);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('AEGIS // A+', 82, h * 0.72, w - 102);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02 });

    const matDecalRear = makeCanvasDecal('mat_decal_rear', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchFg;
        ctx.lineWidth = 7;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.patchFg;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('R-01', w * 0.5, h * 0.40, w - 40);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SECTOR 07', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_vest_cordura) matByName.mat_vest_cordura.color.set(p.cordura);
        if (matByName.mat_vest_trim) matByName.mat_vest_trim.color.set(p.trim);
        if (matByName.mat_vest_plate) matByName.mat_vest_plate.color.set(p.plate);
        if (matByName.mat_vest_hardware) matByName.mat_vest_hardware.color.set(p.hardware);
        if (matByName.mat_vest_accent) matByName.mat_vest_accent.color.set(p.accent);
        if (matByName.mat_vest_beacon) {
            matByName.mat_vest_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_vest_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_vest_beacon, p.beacon, 1.45);
        }
    });

    const pw = L.plateW * 0.5;
    const ph = L.plateH * 0.5;
    const shooterCutPts = [
        [-pw, -ph],
        [pw, -ph],
        [pw, ph * 0.36],
        [pw * 0.54, ph],
        [-pw * 0.54, ph],
        [-pw, ph * 0.36]
    ];

    const frontCarrier = markNamedPart(makeMesh(
        'vest_front_plate',
        makeBeveledExtrude(shooterCutPts, L.plateThick, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }),
        matCordura
    ));
    frontCarrier.position.set(0, 0, L.frontZ);
    animGroup.add(frontCarrier);

    const frontInnerPad = makeMesh('vest_front_liner', makeRoundedBox(L.plateW * 0.82, L.plateH * 0.84, 0.012 * S, 0.005 * S, 2, 2.4), matPlate);
    frontInnerPad.position.set(0, -0.008 * S, L.frontZ - L.plateThick * 0.5 - 0.002 * S);
    animGroup.add(frontInnerPad);

    const rearCarrier = markNamedPart(makeMesh(
        'vest_rear_plate',
        makeBeveledExtrude(shooterCutPts, L.plateThick, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }),
        matCordura
    ));
    rearCarrier.position.set(0, 0, L.rearZ);
    animGroup.add(rearCarrier);

    const rearInnerPad = makeMesh('vest_rear_liner', makeRoundedBox(L.plateW * 0.82, L.plateH * 0.84, 0.012 * S, 0.005 * S, 2, 2.4), matPlate);
    rearInnerPad.position.set(0, -0.008 * S, L.rearZ + L.plateThick * 0.5 + 0.002 * S);
    animGroup.add(rearInnerPad);

    const dragHandlePts = [
        [-0.062 * S, ph * 0.78, L.rearOutZ + 0.006 * S],
        [-0.056 * S, ph * 0.90, L.rearOutZ - 0.022 * S],
        [0, ph * 0.94, L.rearOutZ - 0.028 * S],
        [0.056 * S, ph * 0.90, L.rearOutZ - 0.022 * S],
        [0.062 * S, ph * 0.78, L.rearOutZ + 0.006 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('vest_rear_drag_handle', makeTaperedTube(dragHandlePts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] }), matTrim)));

    const collarPts = [
        [-pw * 0.44, ph * 0.92, L.frontZ - 0.010 * S],
        [-pw * 0.48, ph * 0.98, 0],
        [-pw * 0.42, ph * 0.94, L.rearZ + 0.010 * S],
        [0, ph * 0.98, L.rearZ + 0.004 * S],
        [pw * 0.42, ph * 0.94, L.rearZ + 0.010 * S],
        [pw * 0.48, ph * 0.98, 0],
        [pw * 0.44, ph * 0.92, L.frontZ - 0.010 * S]
    ];
    animGroup.add(makeMesh('vest_neck_collar_trim', makeTaperedTube(collarPts, 0.014 * S, 20, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] }), matTrim));

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const shX = sgn * (pw * 0.64 + (pauldronsTier - 1) * 0.012 * S);
        const strapPts = [
            [sgn * pw * 0.48, ph * 0.72, L.frontZ],
            [shX, L.shoulderLiftY * 0.94, L.frontZ * 0.56],
            [shX, L.shoulderLiftY, 0],
            [shX, L.shoulderLiftY * 0.94, L.rearZ * 0.56],
            [sgn * pw * 0.48, ph * 0.72, L.rearZ]
        ];
        animGroup.add(markNamedPart(makeMesh(
            `vest_shoulder_strap_${tag}`,
            makeTaperedTube(strapPts, 0.034 * S, 18, 8, { profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0] }),
            matCordura
        )));

        const padPts = [
            [shX, L.shoulderLiftY * 0.98, L.frontZ * 0.42],
            [shX, L.shoulderLiftY + 0.010 * S, 0],
            [shX, L.shoulderLiftY * 0.98, L.rearZ * 0.42]
        ];
        animGroup.add(makeMesh(
            `vest_shoulder_pad_${tag}`,
            makeTaperedTube(padPts, 0.042 * S, 12, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }),
            matTrim
        ));

        const buckle = makeMesh(`vest_shoulder_buckle_${tag}`, makeRoundedBox(0.046 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), matHardware);
        buckle.position.set(sgn * pw * 0.50, ph * 0.80, L.frontOutZ + 0.004 * S);
        buckle.rotation.x = -0.22;
        animGroup.add(buckle);

        const dRing = makeMesh(`vest_shoulder_dring_${tag}`, makeRoundedBox(0.030 * S, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.4), matHardware);
        dRing.position.set(sgn * pw * 0.50, ph * 0.62, L.frontOutZ + 0.006 * S);
        animGroup.add(dRing);

        if (pauldronsTier >= 2) {
            const pScale = pauldronsTier === 3 ? 1.18 : 1.0;
            const pauldron = markNamedPart(makeMesh(
                `vest_deltoid_pad_${tag}`,
                makeCurvedPatch(0.115 * S * pScale, 0.125 * S * pScale, 0.016 * S, 0.028 * S, 0.016 * S, { segX: 8, segY: 8, oval: 0.55 }),
                matPlate
            ));
            pauldron.position.set(shX + sgn * 0.048 * S, L.shoulderLiftY - 0.068 * S, 0);
            pauldron.rotation.set(0, sgn * Math.PI * 0.5, sgn * -0.24);
            animGroup.add(pauldron);
        }

        const cummSide = markNamedPart(makeMesh(
            `vest_cummerbund_${tag}`,
            makeRoundedBox(0.028 * S, L.cummH, L.torsoHalfD * 1.48, 0.008 * S, 2, 2.4),
            matCordura
        ));
        cummSide.position.set(sgn * L.sideX, L.cummY, 0);
        animGroup.add(cummSide);

        const sideArmor = makeMesh(
            `vest_side_plate_${tag}`,
            makeRoundedBox(0.014 * S, L.cummH * 0.78, L.torsoHalfD * 1.02, 0.005 * S, 2, 2.4),
            matPlate
        );
        sideArmor.position.set(sgn * (L.sideX + 0.012 * S), L.cummY, 0);
        animGroup.add(sideArmor);

        const cummFrontBridge = [
            [sgn * pw * 0.88, L.cummY, L.frontZ],
            [sgn * (L.sideX * 0.96), L.cummY, L.frontZ * 0.78],
            [sgn * L.sideX, L.cummY, L.torsoHalfD * 0.52]
        ];
        animGroup.add(makeMesh(
            `vest_cumm_bridge_f_${tag}`,
            makeTaperedTube(cummFrontBridge, L.cummH * 0.44, 10, 6, { profile: 'strap', aspect: 0.20, normalHint: [sgn, 0, 1] }),
            matTrim
        ));

        const cummRearBridge = [
            [sgn * pw * 0.88, L.cummY, L.rearZ],
            [sgn * (L.sideX * 0.96), L.cummY, L.rearZ * 0.78],
            [sgn * L.sideX, L.cummY, -L.torsoHalfD * 0.52]
        ];
        animGroup.add(makeMesh(
            `vest_cumm_bridge_r_${tag}`,
            makeTaperedTube(cummRearBridge, L.cummH * 0.44, 10, 6, { profile: 'strap', aspect: 0.20, normalHint: [sgn, 0, -1] }),
            matTrim
        ));

        for (let r = 0; r < 2; r++) {
            const ry = L.cummY + (r === 0 ? -0.028 * S : 0.028 * S);
            const rail = makeMesh(`vest_side_molle_${tag}_${r + 1}`, makeRoundedBox(0.010 * S, 0.018 * S, L.torsoHalfD * 1.15, 0.003 * S, 2, 2.2), matTrim);
            rail.position.set(sgn * (L.sideX + 0.018 * S), ry, 0);
            animGroup.add(rail);
        }
    }

    for (let i = 0; i < 3; i++) {
        const my = -0.155 * S + i * 0.052 * S;
        const barF = makeMesh(`vest_front_molle_${i + 1}`, makeRoundedBox(L.plateW * 0.86, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2), matTrim);
        barF.position.set(0, my, L.frontOutZ + 0.004 * S);
        animGroup.add(barF);

        const barR = makeMesh(`vest_rear_molle_${i + 1}`, makeRoundedBox(L.plateW * 0.84, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2), matTrim);
        barR.position.set(0, my + 0.04 * S, L.rearOutZ - 0.004 * S);
        animGroup.add(barR);
    }

    const magBay = markNamedPart(makeMesh(
        'vest_mag_pouch_bay',
        makeRecessedPanel(0.242 * S, 0.142 * S, 0.068 * S, 0.014 * S, 0.050 * S, 0.008 * S, { upAxis: '+y' }),
        matCordura
    ));
    magBay.position.set(0, L.magY, L.frontOutZ + 0.028 * S);
    animGroup.add(magBay);

    for (let m = 0; m < 3; m++) {
        const mx = (-0.074 + m * 0.074) * S;
        const mag = makeMesh(`vest_mag_insert_${m + 1}`, makeRoundedBox(0.054 * S, 0.128 * S, 0.036 * S, 0.006 * S, 2, 2.3), matPlate);
        mag.position.set(mx, L.magY + 0.022 * S, L.frontOutZ + 0.030 * S);
        mag.rotation.x = 0.06;
        animGroup.add(mag);

        const magFloor = makeMesh(`vest_mag_floor_${m + 1}`, makeRoundedBox(0.058 * S, 0.014 * S, 0.040 * S, 0.004 * S, 2, 2.3), matHardware);
        magFloor.position.set(mx, L.magY + 0.088 * S, L.frontOutZ + 0.034 * S);
        animGroup.add(magFloor);
    }

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', animGroup, [0, L.magTopY, L.frontOutZ + 0.004 * S], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [-openAmount * 1.48, 0, 0]);

    for (let m = 0; m < 3; m++) {
        const mx = (-0.074 + m * 0.074) * S;
        const flapTop = makeMesh(`vest_mag_flap_top_${m + 1}`, makeRoundedBox(0.066 * S, 0.014 * S, 0.066 * S, 0.005 * S, 2, 2.4), matTrim);
        flapTop.position.set(mx, 0.024 * S, 0.032 * S);
        const flapFront = makeMesh(`vest_mag_flap_front_${m + 1}`, makeRoundedBox(0.066 * S, 0.088 * S, 0.014 * S, 0.005 * S, 2, 2.4), matCordura);
        flapFront.position.set(mx, -0.016 * S, 0.062 * S);
        const pullTab = makeMesh(`vest_mag_pull_tab_${m + 1}`, makeRoundedBox(0.024 * S, 0.028 * S, 0.008 * S, 0.003 * S, 2, 2.3), matAccent);
        pullTab.position.set(mx, -0.064 * S, 0.066 * S);
        flapLidOffset.add(flapTop, flapFront, pullTab);
    }

    const adminBay = markNamedPart(makeMesh(
        'vest_admin_pouch',
        makeRecessedPanel(0.178 * S, 0.104 * S, 0.044 * S, 0.012 * S, 0.028 * S, 0.006 * S, { upAxis: '+z' }),
        matCordura
    ));
    adminBay.position.set(0, L.adminY, L.frontOutZ + 0.016 * S);
    animGroup.add(adminBay);

    const mapCard = makeMesh('vest_admin_map_card', makeRoundedBox(0.132 * S, 0.068 * S, 0.008 * S, 0.003 * S, 2, 2.2), matAccent);
    mapCard.position.set(0, L.adminY, L.frontOutZ + 0.018 * S);
    animGroup.add(mapCard);

    const adminFlapPivot = markNamedPart(mountPivotAtLocal('admin_flap_pivot', animGroup, [0, L.adminTopY, L.frontOutZ + 0.036 * S], {
        role: 'admin_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const adminFlapOffset = makeOffsetGroup(adminFlapPivot, 'admin_flap_offset', [-openAmount * 1.25, 0, 0]);
    const adminFlapMesh = markNamedPart(makeMesh('vest_admin_flap_lid', makeRoundedBox(0.168 * S, 0.094 * S, 0.014 * S, 0.005 * S, 2, 2.4), matTrim));
    adminFlapMesh.position.set(0, -0.048 * S, 0.006 * S);
    adminFlapOffset.add(adminFlapMesh);
    mountSurfaceDecal('decal_unit_patch', adminFlapMesh, matDecalPatch, [0.136 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rearPackBay = markNamedPart(makeMesh(
        'vest_rear_hydration_pack',
        makeRecessedPanel(0.214 * S, 0.244 * S, 0.076 * S, 0.016 * S, 0.054 * S, 0.009 * S, { upAxis: '+y' }),
        matCordura
    ));
    rearPackBay.position.set(0, L.rearPackY, L.rearPackZ);
    animGroup.add(rearPackBay);
    mountSurfaceDecal('decal_rear_stencil', rearPackBay, matDecalRear, [0.148 * S, 0.074 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S] });

    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', animGroup, [0, L.rearPackY, L.rearPackZ], {
        role: 'rear_insert_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.09 * S] }, defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', [0, 0, 0], [0, openAmount * 0.08 * S, 0]);
    const rearCanister = markNamedPart(makeMesh('vest_rear_breach_insert', makeRoundedBox(0.162 * S, 0.202 * S, 0.048 * S, 0.010 * S, 2, 2.4), matPlate));
    rearCanister.position.set(0, 0.018 * S, 0);
    const rearInsertHandle = makeMesh('vest_rear_insert_handle', makeRoundedBox(0.088 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matAccent);
    rearInsertHandle.position.set(0, 0.128 * S, 0);
    pouchSlideOffset.add(rearCanister, rearInsertHandle);

    if (hasCommsRig) {
        const radioBody = markNamedPart(makeMesh('vest_comms_radio', makeRoundedBox(0.056 * S, 0.118 * S, 0.040 * S, 0.009 * S, 2, 2.4), matPlate));
        radioBody.position.set(L.sideX + 0.030 * S, L.cummY + 0.042 * S, 0.048 * S);
        animGroup.add(radioBody);

        const radioScreen = makeMesh('vest_comms_led', makeRoundedBox(0.032 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2), matBeacon, false);
        radioScreen.position.set(L.sideX + 0.050 * S, L.cummY + 0.072 * S, 0.048 * S);
        animGroup.add(radioScreen);

        const antPts = [
            [L.sideX + 0.030 * S, L.cummY + 0.096 * S, 0.046 * S],
            [L.sideX + 0.042 * S, L.cummY + 0.210 * S, 0.036 * S],
            [L.sideX + 0.062 * S, L.cummY + 0.315 * S, 0.018 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('vest_comms_antenna', makeTaperedTube(antPts, [0.008 * S, 0.005 * S, 0.003 * S], 12, 6), matHardware)));

        const pttBox = makeMesh('vest_comms_ptt', makeRoundedBox(0.042 * S, 0.054 * S, 0.022 * S, 0.006 * S, 2, 2.4), matPlate);
        pttBox.position.set(pw * 0.56, ph * 0.58, L.frontOutZ + 0.016 * S);
        animGroup.add(pttBox);

        const cordPts = [
            [L.sideX + 0.028 * S, L.cummY + 0.092 * S, 0.054 * S],
            [L.sideX + 0.010 * S, 0.04 * S, L.frontOutZ * 0.85],
            [pw * 0.56, ph * 0.48, L.frontOutZ + 0.014 * S]
        ];
        animGroup.add(makeMesh('vest_comms_cord', makeTaperedTube(cordPts, 0.0055 * S, 12, 6), matTrim));

        const ifakBody = markNamedPart(makeMesh('vest_ifak_pouch', makeRoundedBox(0.056 * S, 0.122 * S, 0.094 * S, 0.012 * S, 2, 2.4), matCordura));
        ifakBody.position.set(-(L.sideX + 0.034 * S), L.cummY + 0.006 * S, -0.012 * S);
        animGroup.add(ifakBody);

        const crossV = makeMesh('vest_ifak_cross_v', makeRoundedBox(0.008 * S, 0.042 * S, 0.014 * S, 0.002 * S, 2, 2.2), matMedRed);
        crossV.position.set(-(L.sideX + 0.064 * S), L.cummY + 0.008 * S, -0.012 * S);
        const crossH = makeMesh('vest_ifak_cross_h', makeRoundedBox(0.008 * S, 0.014 * S, 0.042 * S, 0.002 * S, 2, 2.2), matMedRed);
        crossH.position.set(-(L.sideX + 0.064 * S), L.cummY + 0.008 * S, -0.012 * S);
        animGroup.add(crossV, crossH);

        const chemGeo = makeLatheProfile([[0, -0.048 * S], [0.008 * S, -0.044 * S], [0.008 * S, 0.044 * S], [0, 0.048 * S]], 10);
        const chemLight = makeMesh('vest_chemlight_stick', chemGeo, matBeacon, false);
        chemLight.position.set(-pw * 0.62, ph * 0.42, L.frontOutZ + 0.014 * S);
        chemLight.rotation.z = 0.14;
        animGroup.add(chemLight);
    }

    const strobeBase = makeMesh('vest_ir_strobe_base', makeRoundedBox(0.040 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.4), matHardware);
    strobeBase.position.set(-pw * 0.64, L.shoulderLiftY + 0.018 * S, -0.02 * S);
    const strobeDome = makeMesh('vest_ir_strobe_dome', makeLatheProfile([[0, 0], [0.014 * S, 0.002 * S], [0.012 * S, 0.014 * S], [0, 0.018 * S]], 12), matBeacon, false);
    strobeDome.position.set(-pw * 0.64, L.shoulderLiftY + 0.028 * S, -0.02 * S);
    animGroup.add(strobeBase, strobeDome);

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', animGroup, [L.sideX + 0.036 * S, L.cummY, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shoulder_mount_r', animGroup, [-pw * 0.56, ph * 0.72, L.frontOutZ + 0.014 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_vest_front', type: 'box', parentNode: animGroup, center: [0, -0.01 * S, L.frontZ + 0.025 * S], halfExtents: [L.plateW * 0.52, L.plateH * 0.52, 0.055 * S], layer: 'equipment' });
    addCollider({ name: 'col_vest_rear', type: 'box', parentNode: animGroup, center: [0, -0.01 * S, L.rearZ - 0.025 * S], halfExtents: [L.plateW * 0.52, L.plateH * 0.52, 0.058 * S], layer: 'equipment' });
    addCollider({ name: 'col_vest_side_l', type: 'box', parentNode: animGroup, center: [L.sideX, L.cummY, 0], halfExtents: [0.045 * S, L.cummH * 0.56, L.torsoHalfD * 0.88], layer: 'equipment' });
    addCollider({ name: 'col_vest_side_r', type: 'box', parentNode: animGroup, center: [-L.sideX, L.cummY, 0], halfExtents: [0.045 * S, L.cummH * 0.56, L.torsoHalfD * 0.88], layer: 'equipment' });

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