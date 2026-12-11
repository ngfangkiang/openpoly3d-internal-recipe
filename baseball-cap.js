// Asset: baseball_cap | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'baseball_cap',
    name: 'Baseball Cap',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_hat', 'adjustable_strap'],
    sceneTags: ['hat', 'baseball_cap', 'wearable', 'streetwear', 'sport'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'varsity_blue', options: ['varsity_blue', 'crimson_slugger', 'midnight_cyber'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        billLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasSidePin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Varsity Blue',
            values: { colorway: 'varsity_blue', fitClearance: 1.0, billLength: 1.0, openAmount: 0.0, hasSidePin: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Bill Compact',
            values: { colorway: 'varsity_blue', fitClearance: 0.95, billLength: 0.75, openAmount: 0.0, hasSidePin: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Pro Slugger XL',
            values: { colorway: 'crimson_slugger', fitClearance: 1.15, billLength: 1.30, openAmount: 0.25, hasSidePin: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Reflective',
            values: { colorway: 'midnight_cyber', fitClearance: 1.05, billLength: 1.10, openAmount: 0.5, hasSidePin: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Strap Long Bill',
            values: { colorway: 'crimson_slugger', fitClearance: 1.0, billLength: 1.20, openAmount: 1.0, hasSidePin: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sport_sunglasses', 'varsity_backpack', 'aviator_beanie', 'wireless_headphones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['varsity_blue', 'crimson_slugger', 'midnight_cyber'], 'varsity_blue');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const billLength = clamp(options.billLength, 0.75, 1.30, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSidePin = options.hasSidePin !== undefined ? Boolean(options.hasSidePin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, fitClearance, billLength, openAmount, hasSidePin, nightMode, scale: S });

    const PALETTES = {
        varsity_blue: {
            crown: '#2F6FD6',
            bill: '#1E3F7A',
            trim: '#FFF6E5',
            liner: '#3A414A',
            metal: '#D4A24C',
            accent: '#FF9E2C'
        },
        crimson_slugger: {
            crown: '#C93B4B',
            bill: '#3A414A',
            trim: '#FFF6E5',
            liner: '#2E333B',
            metal: '#B8C4D0',
            accent: '#FF3B6B'
        },
        midnight_cyber: {
            crown: '#2E333B',
            bill: '#1C2026',
            trim: '#B8C4D0',
            liner: '#181B20',
            metal: '#D4A24C',
            accent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.varsity_blue;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRxRaw = Math.max(0.165, clr.innerRx || 0.176);
    const innerRzRaw = Math.max(0.175, clr.innerRz || 0.186);
    const crownClearRaw = Math.max(0.128, clr.crownClearY || 0.138);
    const wallTVal = 0.016 * S;
    const outerRxVal = innerRxRaw * S + wallTVal;
    const outerRzVal = innerRzRaw * S + wallTVal;

    const L = strictLayout({
        S,
        innerRx: innerRxRaw * S,
        innerRz: innerRzRaw * S,
        wallT: wallTVal,
        outerRx: outerRxVal,
        outerRz: outerRzVal,
        inRatio: Math.max((innerRxRaw * S) / outerRxVal, (innerRzRaw * S) / outerRzVal),
        innerH: crownClearRaw * S,
        outerH: crownClearRaw * S + 0.032 * S,
        billW: outerRxVal * 1.88,
        billL: 0.168 * S * billLength,
        billThick: 0.015 * S,
        billY: 0.018 * S,
        billPitch: 0.15,
        rButton: 0.018 * S,
        rEyelet: 0.0085 * S,
        rPatch: 0.046 * S,
        rPin: 0.022 * S
    });

    const matCrown = makeMat('mat_cap_crown', 'primary_surface', {
        color: pal.crown, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBill = makeMat('mat_cap_bill', 'secondary_trim', {
        color: pal.bill, roughness: 0.72, metalness: 0.03, microKind: 'cloth'
    });
    const matTrim = makeMat('mat_cap_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'cloth'
    });
    const matLiner = makeMat('mat_cap_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_cap_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_cap_accent', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_cap_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.bill;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.024;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.trim;
        ctx.font = `900 ${Math.round(w * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V', cx, cy + h * 0.02, w * 0.55);

        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.24, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.58, metalness: 0.04,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.varsity_blue;
        if (matByName.mat_cap_crown) matByName.mat_cap_crown.color.set(p.crown);
        if (matByName.mat_cap_bill) matByName.mat_cap_bill.color.set(p.bill);
        if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
        if (matByName.mat_cap_liner) matByName.mat_cap_liner.color.set(p.liner);
        if (matByName.mat_cap_hardware) matByName.mat_cap_hardware.color.set(p.metal);
        if (matByName.mat_cap_accent) {
            matByName.mat_cap_accent.color.set(p.accent);
            setDayEmissive(matByName.mat_cap_accent, p.accent, 0.18);
            setNightEmissive(matByName.mat_cap_accent, p.accent, 1.35);
        }
        if (matByName.mat_cap_emblem_decal) {
            setDayEmissive(matByName.mat_cap_emblem_decal, p.accent, 0.06);
            setNightEmissive(matByName.mat_cap_emblem_decal, p.accent, 0.65);
        }
    });

    const evalDome = (phi, theta, offset = 0) => {
        const rNorm = Math.pow(Math.sin(phi), 0.90);
        const yVal = L.outerH * Math.pow(Math.cos(phi), 0.85);
        const rx = L.outerRx * rNorm;
        const rz = L.outerRz * rNorm;
        const nx = Math.sin(phi) * Math.sin(theta) / Math.max(0.01, L.outerRx);
        const ny = Math.cos(phi) / Math.max(0.01, L.outerH);
        const nz = Math.sin(phi) * Math.cos(theta) / Math.max(0.01, L.outerRz);
        const nLen = Math.hypot(nx, ny, nz) || 1;
        return {
            pos: [
                rx * Math.sin(theta) + (nx / nLen) * offset,
                yVal + (ny / nLen) * offset,
                rz * Math.cos(theta) + (nz / nLen) * offset
            ],
            normal: [nx / nLen, ny / nLen, nz / nLen]
        };
    };

    const crownPts = [[0, L.innerH]];
    for (let i = 1; i <= 10; i++) {
        const phi = (i / 10) * (Math.PI * 0.5);
        crownPts.push([L.inRatio * Math.pow(Math.sin(phi), 0.92), L.innerH * Math.pow(Math.cos(phi), 0.88)]);
    }
    crownPts.push([L.inRatio + (1 - L.inRatio) * 0.35, -0.005 * S]);
    crownPts.push([L.inRatio + (1 - L.inRatio) * 0.78, -0.005 * S]);
    for (let i = 12; i >= 1; i--) {
        const phi = (i / 12) * (Math.PI * 0.5);
        crownPts.push([Math.pow(Math.sin(phi), 0.90), L.outerH * Math.pow(Math.cos(phi), 0.85)]);
    }
    crownPts.push([0, L.outerH]);

    const crownGeo = makeLatheProfile(crownPts, 28, [L.outerRx, 1, L.outerRz], 38);
    const crownShell = markNamedPart(makeMesh('cap_crown_shell', crownGeo, matCrown));
    animGroup.add(crownShell);

    const sweatPts = [
        [L.inRatio * 0.985, 0.002 * S],
        [L.inRatio * 0.965, 0.004 * S],
        [L.inRatio * 0.962, 0.028 * S],
        [L.inRatio * 0.985, 0.032 * S],
        [L.inRatio * 0.998, 0.024 * S],
        [L.inRatio * 0.998, 0.004 * S],
        [L.inRatio * 0.985, 0.002 * S]
    ];
    const sweatBand = markNamedPart(makeMesh('cap_sweatband_inner', makeLatheProfile(sweatPts, 24, [L.outerRx, 1, L.outerRz], 32), matLiner));
    animGroup.add(sweatBand);

    const rimLoopPts = [];
    for (let i = 0; i < 24; i++) {
        const th = (i / 24) * Math.PI * 2;
        rimLoopPts.push([Math.sin(th) * (L.outerRx + 0.002 * S), 0.004 * S, Math.cos(th) * (L.outerRz + 0.002 * S)]);
    }
    const rimPiping = markNamedPart(makeMesh('cap_rim_piping', makeTaperedTube(rimLoopPts, 0.0055 * S, 24, 6, { closed: true }), matTrim));
    animGroup.add(rimPiping);

    const seamAngles = [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, -(2 * Math.PI) / 3, -Math.PI / 3];
    for (let sIdx = 0; sIdx < seamAngles.length; sIdx++) {
        const th = seamAngles[sIdx];
        const seamPts = [];
        const maxPhi = sIdx === 3 ? 1.18 : 1.54;
        for (let k = 0; k <= 8; k++) {
            const phi = 0.08 + (k / 8) * (maxPhi - 0.08);
            seamPts.push(evalDome(phi, th, 0.0028 * S).pos);
        }
        const seamMesh = makeMesh(`cap_seam_rib_${sIdx + 1}`, makeTaperedTube(seamPts, 0.0038 * S, 10, 6), matTrim);
        animGroup.add(seamMesh);
    }

    const btnPts = [
        [0, 0],
        [L.rButton * 0.92, 0.002 * S],
        [L.rButton, 0.008 * S],
        [L.rButton * 0.72, 0.015 * S],
        [0, 0.017 * S]
    ];
    const topButton = markNamedPart(makeMesh('cap_top_button', makeLatheProfile(btnPts, 16, null, 35), matBill));
    topButton.position.set(0, L.outerH - 0.003 * S, 0);
    const btnCollarPts = [
        [L.rButton * 0.72, 0],
        [L.rButton * 1.12, 0],
        [L.rButton * 1.14, 0.005 * S],
        [L.rButton * 0.85, 0.006 * S],
        [L.rButton * 0.72, 0]
    ];
    const topButtonCollar = makeMesh('cap_top_button_collar', makeLatheProfile(btnCollarPts, 16, null, 30), matHardware);
    topButtonCollar.position.set(0, L.outerH - 0.004 * S, 0);
    animGroup.add(topButton, topButtonCollar);

    const eyeletGeo = makeLatheProfile([
        [L.rEyelet * 0.45, 0],
        [L.rEyelet, 0],
        [L.rEyelet, 0.0055 * S],
        [L.rEyelet * 0.45, 0.0055 * S],
        [L.rEyelet * 0.45, 0]
    ], 12, null, 30);
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let eIdx = 0; eIdx < 6; eIdx++) {
        const th = (eIdx * Math.PI) / 3 + Math.PI / 6;
        const dPt = evalDome(0.60, th, -0.001 * S);
        const eyeMesh = makeMesh(`cap_eyelet_${eIdx + 1}`, eyeletGeo, matHardware);
        eyeMesh.position.set(dPt.pos[0], dPt.pos[1], dPt.pos[2]);
        const nVec = new THREE.Vector3(dPt.normal[0], dPt.normal[1], dPt.normal[2]).normalize();
        eyeMesh.quaternion.setFromUnitVectors(upVec, nVec);
        animGroup.add(eyeMesh);
    }

    const visorGroup = makeGroup('cap_visor_group');
    visorGroup.position.set(0, L.billY, L.outerRz + L.billL * 0.34);
    visorGroup.rotation.x = -Math.PI * 0.5 + L.billPitch;
    animGroup.add(visorGroup);

    const visorBill = markNamedPart(makeMesh(
        'cap_visor_bill',
        makeCurvedPatch(L.billW, L.billL, L.billThick, 0.24, 0.03, { segX: 16, segY: 10, oval: 0.78 }),
        matBill
    ));
    const visorSandwich = markNamedPart(makeMesh(
        'cap_visor_sandwich_lip',
        makeCurvedPatch(L.billW + 0.008 * S, L.billL + 0.008 * S, L.billThick * 0.36, 0.24, 0.03, { segX: 16, segY: 10, oval: 0.78 }),
        matAccent
    ));
    visorGroup.add(visorBill, visorSandwich);

    const stitchGeo1 = makeCurvedPatch(L.billW * 0.88, L.billL * 0.86, 0.003 * S, 0.24, 0.03, { segX: 14, segY: 8, oval: 0.78 });
    const visorTopPanel = makeMesh('cap_visor_top_stitch', stitchGeo1, matCrown);
    visorTopPanel.position.set(0, 0, L.billThick * 0.44);
    visorGroup.add(visorTopPanel);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rPos = evalDome(1.48, sgn * 0.92, 0.003 * S);
        const rivet = makeMesh(`cap_visor_rivet_${side}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.5), matHardware);
        rivet.position.set(rPos.pos[0], rPos.pos[1], rPos.pos[2]);
        rivet.lookAt(rPos.pos[0] + rPos.normal[0], rPos.pos[1] + rPos.normal[1], rPos.pos[2] + rPos.normal[2]);
        animGroup.add(rivet);
    }

    const patchAnchor = evalDome(1.04, 0, -0.004 * S);
    const patchBackingGeo = makeLatheProfile([
        [0, 0],
        [L.rPatch, 0],
        [L.rPatch, 0.008 * S],
        [L.rPatch * 0.92, 0.011 * S],
        [0, 0.011 * S]
    ], 20, null, 32);
    patchBackingGeo.rotateX(Math.PI * 0.5);
    const patchBacking = markNamedPart(makeMesh('cap_front_patch_backing', patchBackingGeo, matTrim));
    patchBacking.position.set(patchAnchor.pos[0], patchAnchor.pos[1], patchAnchor.pos[2]);
    patchBacking.lookAt(
        patchAnchor.pos[0] + patchAnchor.normal[0],
        patchAnchor.pos[1] + patchAnchor.normal[1],
        patchAnchor.pos[2] + patchAnchor.normal[2]
    );
    animGroup.add(patchBacking);

    mountSurfaceDecal('cap_front_emblem_decal', patchBacking, matPatchDecal, [L.rPatch * 1.72, L.rPatch * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: patchBacking
    });

    const archPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = (i / 10) * Math.PI;
        const th = Math.PI + Math.cos(u) * 0.36;
        const phi = 1.54 - Math.sin(u) * 0.36;
        archPts.push(evalDome(phi, th, 0.005 * S).pos);
    }
    const rearArchTrim = markNamedPart(makeMesh('cap_rear_arch_trim', makeTaperedTube(archPts, 0.0065 * S, 14, 6), matTrim));
    animGroup.add(rearArchTrim);

    const rearBay = makeMesh('cap_rear_bay_recess', makeRoundedBox(0.095 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.4), matLiner);
    rearBay.position.set(0, 0.030 * S, -(L.outerRz - 0.004 * S));
    animGroup.add(rearBay);

    const strapFixed = markNamedPart(makeMesh('cap_strap_fixed_l', makeRoundedBox(0.052 * S, 0.022 * S, 0.010 * S, 0.003 * S, 2, 2.4), matBill));
    strapFixed.position.set(0.036 * S, 0.022 * S, -(L.outerRz + 0.004 * S));
    strapFixed.rotation.y = 0.16;
    const strapBuckle = markNamedPart(makeMesh('cap_strap_buckle', makeRoundedBox(0.026 * S, 0.030 * S, 0.016 * S, 0.004 * S, 2, 2.5), matHardware));
    strapBuckle.position.set(0.006 * S, 0.022 * S, -(L.outerRz + 0.008 * S));
    animGroup.add(strapFixed, strapBuckle);

    const strapClaspPivot = markNamedPart(mountPivotAtLocal('strap_clasp_pivot', animGroup, [-0.048 * S, 0.022 * S, -(L.outerRz + 0.005 * S)], {
        role: 'strap_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-55, 0] }, defaultOpenRatio: 0
    }));
    const strapClaspOffset = makeOffsetGroup(strapClaspPivot, 'strap_clasp_offset', { rot: [0, -openAmount * 0.78, 0] });
    const strapTail = markNamedPart(makeMesh('cap_strap_tail', makeRoundedBox(0.068 * S, 0.020 * S, 0.009 * S, 0.003 * S, 2, 2.4), matBill));
    strapTail.position.set(0.030 * S, 0, -0.002 * S);
    strapClaspOffset.add(strapTail);

    for (let st = 0; st < 3; st++) {
        const stud = makeMesh(`cap_strap_stud_${st + 1}`, makeRoundedBox(0.007 * S, 0.007 * S, 0.008 * S, 0.0025 * S, 2, 2.5), matTrim);
        stud.position.set((0.014 + st * 0.016) * S, 0, -0.007 * S);
        strapClaspOffset.add(stud);
    }

    if (hasSidePin) {
        const pinAnchor = evalDome(1.14, Math.PI * 0.48, -0.003 * S);
        const pinGroup = makeGroup('cap_side_pin_group');
        pinGroup.position.set(pinAnchor.pos[0], pinAnchor.pos[1], pinAnchor.pos[2]);
        pinGroup.lookAt(
            pinAnchor.pos[0] + pinAnchor.normal[0],
            pinAnchor.pos[1] + pinAnchor.normal[1],
            pinAnchor.pos[2] + pinAnchor.normal[2]
        );
        animGroup.add(pinGroup);

        const pinBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rPin, 0],
            [L.rPin, 0.007 * S],
            [L.rPin * 0.85, 0.009 * S],
            [0, 0.009 * S]
        ], 16, null, 30);
        pinBaseGeo.rotateX(Math.PI * 0.5);
        const pinBase = markNamedPart(makeMesh('cap_side_pin_base', pinBaseGeo, matHardware));
        pinGroup.add(pinBase);

        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
            const r = k % 2 === 0 ? L.rPin * 0.68 : L.rPin * 0.30;
            starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const pinStar = makeMesh('cap_side_pin_star', makeBeveledExtrude(starPts, 0.005 * S, 0.0012 * S), matAccent);
        pinStar.position.set(0, 0, 0.009 * S);
        pinGroup.add(pinStar);

        const tabAnchor = evalDome(1.48, Math.PI * 0.55, 0.003 * S);
        const sideTab = makeMesh('cap_side_piping_tab', makeRoundedBox(0.008 * S, 0.016 * S, 0.026 * S, 0.003 * S, 2, 2.4), matAccent);
        sideTab.position.set(tabAnchor.pos[0], tabAnchor.pos[1], tabAnchor.pos[2]);
        animGroup.add(sideTab);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });
    addAutoCollider(crownShell, { name: 'col_cap_crown', type: 'box', layer: 'equipment', pad: 0.004 * S });
    addAutoCollider(visorBill, { name: 'col_cap_visor', type: 'box', layer: 'equipment', pad: 0.002 * S });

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