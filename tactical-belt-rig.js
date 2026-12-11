// Asset: tactical_belt_rig | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical MOLLE battle belt rig with Cobra quick-release buckle, modular pouches, rear IFAK medkit, comms radio, and articulated drop-leg holster.
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'tactical_belt_rig',
    name: 'Tactical Belt Rig',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'openable_pouches', 'modular_molle'],
    sceneTags: ['tactical', 'belt', 'wearable', 'military', 'scifi', 'pouches', 'holster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'night_ops'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasDropHolster: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Standard', values: { colorway: 'ranger_olive', fitClearance: 1.0, pouchCount: 3, hasDropHolster: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Light', values: { colorway: 'coyote_tan', fitClearance: 0.95, pouchCount: 1, hasDropHolster: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'ranger_olive', fitClearance: 1.15, pouchCount: 4, hasDropHolster: true, openAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Active', values: { colorway: 'night_ops', fitClearance: 1.05, pouchCount: 3, hasDropHolster: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Patrol', values: { colorway: 'coyote_tan', fitClearance: 1.0, pouchCount: 2, hasDropHolster: false, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_ammo_pack', 'tactical_nvg_goggles', 'tactical_combat_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'night_ops'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const pouchCount = clampInt(options.pouchCount, 1, 4, 3);
    const hasDropHolster = options.hasDropHolster !== undefined ? Boolean(options.hasDropHolster) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, hasDropHolster, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#3E4F3C', webbing: '#2B3529', kydex: '#2E333B', metal: '#424A54', brass: '#D4A24C', dump: '#566450', glow: '#00E5FF' },
        coyote_tan: { cordura: '#9C825E', webbing: '#6E5A3E', kydex: '#4A3F32', metal: '#3D424A', brass: '#D4A24C', dump: '#B59B76', glow: '#FF9E2C' },
        night_ops: { cordura: '#2D323A', webbing: '#1E2228', kydex: '#38404C', metal: '#586474', brass: '#B8C4D0', dump: '#3A414A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const baseRx = Math.max(0.160, (clr.torsoHalfW || 0.168) * 0.98) * fitClearance * S;
    const baseRz = Math.max(0.122, (clr.torsoDepth || 0.24) * 0.52) * fitClearance * S;
    const beltThick = 0.018 * S;
    const L = strictLayout({
        S,
        innerRx: baseRx,
        innerRz: baseRz,
        beltMidRx: baseRx + beltThick * 0.5,
        beltMidRz: baseRz + beltThick * 0.5,
        outerRx: baseRx + beltThick,
        outerRz: baseRz + beltThick,
        beltH: 0.072 * S,
        beltThick,
        innerWebH: 0.044 * S,
        innerWebThick: 0.010 * S,
        buckleW: 0.076 * S,
        buckleH: 0.056 * S,
        buckleD: 0.022 * S,
        pouchW: 0.068 * S,
        pouchH: 0.118 * S,
        pouchD: 0.042 * S,
        medkitW: 0.128 * S,
        medkitH: 0.098 * S,
        medkitD: 0.056 * S,
        holsterDropY: -0.185 * S,
        thighRx: 0.078 * fitClearance * S,
        thighRz: 0.082 * fitClearance * S,
        rCanister: 0.022 * S,
        rKnob: 0.008 * S,
        rAntenna: 0.0038 * S,
        rBeacon: 0.0085 * S,
        pouchCount
    });

    const matCordura = makeMat('mat_belt_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_belt_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.76, metalness: 0.04, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matKydex = makeMat('mat_kydex_polymer', 'secondary_trim', {
        color: pal.kydex, roughness: 0.44, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matDumpCloth = makeMat('mat_dump_cloth', 'cloth_accent', {
        color: pal.dump, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMagPolymer = makeMat('mat_mag_polymer', 'secondary_trim', {
        color: '#262B32', roughness: 0.52, metalness: 0.05, microKind: 'panel_lines'
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalIfak = makeCanvasDecal('mat_decal_ifak', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A2F36';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#C93B4B';
        const cx = w * 0.34;
        const cy = h * 0.5;
        ctx.fillRect(cx - 16, cy - 48, 32, 96);
        ctx.fillRect(cx - 48, cy - 16, 96, 32);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK', w * 0.72, h * 0.44, w * 0.42);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('MED-01', w * 0.72, h * 0.68, w * 0.42);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.04, transparent: true });

    const matDecalRadio = makeCanvasDecal('mat_decal_radio', (ctx, w, h) => {
        ctx.fillStyle = '#0D171C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('CH-04', 22, 20, w - 44);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('ENC TX', 22, 62, w - 44);
        ctx.fillStyle = '#00E5FF';
        for (let i = 0; i < 6; i++) {
            const bh = 12 + i * 7;
            ctx.fillRect(150 + i * 14, 92 - bh, 9, bh);
        }
        ctx.strokeStyle = '#38E8B0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, 128);
        ctx.lineTo(68, 128);
        ctx.lineTo(86, 108);
        ctx.lineTo(104, 146);
        ctx.lineTo(122, 128);
        ctx.lineTo(234, 128);
        ctx.stroke();
    }, {
        width: 256, height: 160, roughness: 0.16, metalness: 0.12, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matDecalBuckle = makeCanvasDecal('mat_decal_buckle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D-QR', w * 0.5, h * 0.40, w - 36);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('18 kN LOCK', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_belt_cordura) matByName.mat_belt_cordura.color.set(p.cordura);
        if (matByName.mat_belt_webbing) matByName.mat_belt_webbing.color.set(p.webbing);
        if (matByName.mat_kydex_polymer) matByName.mat_kydex_polymer.color.set(p.kydex);
        if (matByName.mat_dump_cloth) matByName.mat_dump_cloth.color.set(p.dump);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_beacon_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_beacon_glow, p.glow, 1.45);
        }
        if (matByName.mat_decal_radio) {
            setDayEmissive(matByName.mat_decal_radio, p.glow, 0.18);
            setNightEmissive(matByName.mat_decal_radio, p.glow, 0.95);
        }
    });

    const evalBeltPt = (angRad, rx, rz, y = 0) => [Math.sin(angRad) * rx, y, Math.cos(angRad) * rz];
    const evalBeltYaw = (angRad, rx, rz) => Math.atan2(Math.sin(angRad) * rz, Math.cos(angRad) * rx);

    // 1. Primary Padded MOLLE Battle Belt Ring + Inner Webbing + PALS Rows
    const beltRingPts = [];
    const webRingPts = [];
    const palsUpperPts = [];
    const palsLowerPts = [];
    const segRing = 36;
    for (let i = 0; i < segRing; i++) {
        const a = (i / segRing) * Math.PI * 2;
        beltRingPts.push(evalBeltPt(a, L.beltMidRx, L.beltMidRz, 0));
        webRingPts.push(evalBeltPt(a, L.outerRx + 0.004 * S, L.outerRz + 0.004 * S, 0));
        palsUpperPts.push(evalBeltPt(a, L.outerRx + 0.0065 * S, L.outerRz + 0.0065 * S, 0.019 * S));
        palsLowerPts.push(evalBeltPt(a, L.outerRx + 0.0065 * S, L.outerRz + 0.0065 * S, -0.019 * S));
    }

    const beltMainMesh = markNamedPart(makeMesh(
        'battle_belt_pad',
        makeTaperedTube(beltRingPts, L.beltThick * 0.5, 40, 10, {
            profile: 'rect', aspect: L.beltH / L.beltThick, closed: true, normalHint: [0, 1, 0], squareness: 0.72
        }),
        matCordura
    ));
    const innerWebMesh = makeMesh(
        'inner_rig_webbing',
        makeTaperedTube(webRingPts, L.innerWebThick * 0.5, 40, 8, {
            profile: 'strap', aspect: L.innerWebH / L.innerWebThick, closed: true, normalHint: [0, 1, 0]
        }),
        matWebbing
    );
    const palsUpperMesh = makeMesh(
        'molle_pals_upper',
        makeTaperedTube(palsUpperPts, 0.0032 * S, 40, 6, {
            profile: 'strap', aspect: 3.4, closed: true, normalHint: [0, 1, 0]
        }),
        matWebbing
    );
    const palsLowerMesh = makeMesh(
        'molle_pals_lower',
        makeTaperedTube(palsLowerPts, 0.0032 * S, 40, 6, {
            profile: 'strap', aspect: 3.4, closed: true, normalHint: [0, 1, 0]
        }),
        matWebbing
    );
    animGroup.add(beltMainMesh, innerWebMesh, palsUpperMesh, palsLowerMesh);

    // Sculpted vertical MOLLE keeper loops & lumbar pad ribs around perimeter
    const keeperAngles = [-2.55, -2.0, -1.2, -0.45, 0.45, 1.2, 2.0, 2.55];
    for (let i = 0; i < keeperAngles.length; i++) {
        const a = keeperAngles[i];
        const pt = evalBeltPt(a, L.outerRx + 0.005 * S, L.outerRz + 0.005 * S, 0);
        const loop = makeMesh(`molle_keeper_${i + 1}`, makeRoundedBox(0.014 * S, L.beltH + 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4), matWebbing);
        loop.position.set(pt[0], pt[1], pt[2]);
        loop.rotation.y = evalBeltYaw(a, L.outerRx, L.outerRz);
        animGroup.add(loop);
    }

    // 2. Front Cobra Quick-Release Buckle Assembly (+Z)
    const buckleGroup = markNamedPart(makeGroup('cobra_buckle_assembly'));
    buckleGroup.position.set(0, 0, L.outerRz + 0.009 * S);
    animGroup.add(buckleGroup);

    const buckleBody = makeMesh(
        'cobra_buckle_body',
        makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.010 * S, 0.007 * S, 0.0035 * S, { face: '+z' }),
        matMetal
    );
    const buckleMaleTongue = makeMesh(
        'cobra_buckle_tongue',
        makeRoundedBox(L.buckleW * 0.34, L.buckleH * 0.72, L.buckleD * 0.78, 0.004 * S, 2, 2.5),
        matKydex
    );
    buckleMaleTongue.position.set(-L.buckleW * 0.44, 0, -0.003 * S);

    const buckleBarR = makeMesh(
        'cobra_buckle_bar_r',
        makeRoundedBox(L.buckleW * 0.24, L.buckleH * 0.84, L.buckleD * 0.74, 0.004 * S, 2, 2.5),
        matMetal
    );
    buckleBarR.position.set(L.buckleW * 0.44, 0, -0.003 * S);

    for (const [idx, ySgn] of [-1, 1].entries()) {
        const ear = makeMesh(
            `cobra_release_ear_${idx === 0 ? 'bot' : 'top'}`,
            makeRoundedBox(0.022 * S, 0.014 * S, 0.012 * S, 0.0035 * S, 2, 2.4),
            matBrass
        );
        ear.position.set(-L.buckleW * 0.16, ySgn * (L.buckleH * 0.5 + 0.004 * S), 0.002 * S);
        buckleGroup.add(ear);
    }
    buckleGroup.add(buckleBody, buckleMaleTongue, buckleBarR);

    const buckleLatchPivot = markNamedPart(mountPivotAtLocal('buckle_latch_pivot', buckleGroup, [0, L.buckleH * 0.38, L.buckleD * 0.46], {
        role: 'buckle_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 0] }, defaultOpenRatio: 0
    }));
    const buckleLatchOffset = makeOffsetGroup(buckleLatchPivot, 'buckle_latch_offset', { rot: [-openAmount * 0.65, 0, 0] });
    const buckleLatchPlate = makeMesh(
        'cobra_buckle_latch',
        makeRoundedBox(L.buckleW * 0.62, L.buckleH * 0.58, 0.009 * S, 0.0025 * S, 2, 2.4),
        matMetal
    );
    buckleLatchPlate.position.set(0.004 * S, -L.buckleH * 0.36, 0.004 * S);
    buckleLatchOffset.add(buckleLatchPlate);
    mountSurfaceDecal('decal_cobra_plate', buckleLatchPlate, matDecalBuckle, [L.buckleW * 0.50, L.buckleH * 0.42], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: buckleLatchOffset
    });

    // 3. Front-Left Tactical Comms Radio (+X, +Z)
    const radioAng = 0.64;
    const radioPt = evalBeltPt(radioAng, L.outerRx + 0.024 * S, L.outerRz + 0.024 * S, 0.012 * S);
    const radioGroup = markNamedPart(makeGroup('tactical_radio_unit'));
    radioGroup.position.set(radioPt[0], radioPt[1], radioPt[2]);
    radioGroup.rotation.y = evalBeltYaw(radioAng, L.outerRx, L.outerRz);
    animGroup.add(radioGroup);

    const radioCradle = makeMesh('radio_belt_cradle', makeRoundedBox(0.062 * S, 0.088 * S, 0.036 * S, 0.007 * S, 2, 2.4), matCordura);
    radioCradle.position.set(0, -0.010 * S, -0.004 * S);
    const radioBody = makeMesh('radio_chassis', makeRecessedPanel(0.054 * S, 0.104 * S, 0.028 * S, 0.007 * S, 0.005 * S, 0.003 * S, { face: '+z' }), matKydex);
    radioBody.position.set(0, 0.016 * S, 0.003 * S);
    const radioAntenna = makeMesh(
        'radio_whip_antenna',
        makeTaperedTube([[0.016 * S, 0.060 * S, 0], [0.020 * S, 0.135 * S, -0.006 * S], [0.024 * S, 0.205 * S, -0.014 * S]], [L.rAntenna * 1.4, L.rAntenna, L.rAntenna * 0.55], 12, 6),
        matMetal
    );
    const radioKnob = makeMesh(
        'radio_channel_knob',
        makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.78, 0.018 * S], [0, 0.018 * S]], 12),
        matBrass
    );
    radioKnob.position.set(-0.012 * S, 0.066 * S, 0.002 * S);
    const radioLed = makeMesh('radio_status_led', makeRoundedBox(0.010 * S, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.2), matBeacon, false);
    radioLed.position.set(-0.014 * S, 0.056 * S, 0.016 * S);
    const radioStrap = makeMesh('radio_bungee_strap', makeRoundedBox(0.016 * S, 0.072 * S, 0.012 * S, 0.003 * S, 2, 2.4), matWebbing);
    radioStrap.position.set(0, -0.010 * S, -0.022 * S);
    radioGroup.add(radioCradle, radioBody, radioAntenna, radioKnob, radioLed, radioStrap);

    mountSurfaceDecal('decal_radio_oled', radioBody, matDecalRadio, [0.036 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.016 * S], conformToSurface: 'auto', parent: radioGroup
    });

    // 4. Modular Left-Hip Magazine & Utility Pouches (1..pouchCount)
    const pouchSlots = [1.34, 1.80, 2.24, -0.72];
    let primaryLeftPouchHost = animGroup;
    for (let i = 0; i < L.pouchCount; i++) {
        const ang = pouchSlots[i];
        const pt = evalBeltPt(ang, L.outerRx + L.pouchD * 0.52, L.outerRz + L.pouchD * 0.52, -0.008 * S);
        const pouchGrp = markNamedPart(makeGroup(`mag_pouch_${i + 1}`));
        pouchGrp.position.set(pt[0], pt[1], pt[2]);
        pouchGrp.rotation.y = evalBeltYaw(ang, L.outerRx, L.outerRz);
        animGroup.add(pouchGrp);
        if (i === 0) primaryLeftPouchHost = pouchGrp;

        const pBody = makeMesh(
            `mag_pouch_body_${i + 1}`,
            makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.008 * S, 0.012 * S, 0.0035 * S, { face: '+y' }),
            matCordura
        );
        const pMolleFront = makeMesh(
            `mag_pouch_web_${i + 1}`,
            makeRoundedBox(L.pouchW * 0.88, 0.018 * S, 0.008 * S, 0.002 * S, 2, 2.3),
            matWebbing
        );
        pMolleFront.position.set(0, -0.012 * S, L.pouchD * 0.5 + 0.002 * S);
        const pBackBridge = makeMesh(
            `mag_pouch_mount_${i + 1}`,
            makeRoundedBox(L.pouchW * 0.65, L.beltH * 0.92, 0.016 * S, 0.003 * S, 2, 2.3),
            matWebbing
        );
        pBackBridge.position.set(0, 0.008 * S, -L.pouchD * 0.5 - 0.004 * S);
        const pMagInsert = makeMesh(
            `mag_insert_${i + 1}`,
            makeRoundedBox(L.pouchW * 0.68, L.pouchH * 0.82, L.pouchD * 0.56, 0.005 * S, 2, 2.4),
            matMagPolymer
        );
        pMagInsert.position.set(0, 0.020 * S, 0);
        const pMagFloor = makeMesh(
            `mag_floorplate_${i + 1}`,
            makeRoundedBox(L.pouchW * 0.74, 0.014 * S, L.pouchD * 0.64, 0.003 * S, 2, 2.4),
            matKydex
        );
        pMagFloor.position.set(0, L.pouchH * 0.48, 0.002 * S);
        pouchGrp.add(pBody, pMolleFront, pBackBridge, pMagInsert, pMagFloor);

        if (i === 0) {
            const flapPivot = markNamedPart(mountPivotAtLocal('pouch_flap_l_pivot', pouchGrp, [0, L.pouchH * 0.50, -L.pouchD * 0.42], {
                role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: 0
            }));
            const flapOff = makeOffsetGroup(flapPivot, 'pouch_flap_l_offset', { rot: [-openAmount * 1.45, 0, 0] });
            const flapTop = makeMesh('pouch_flap_l_top', makeRoundedBox(L.pouchW * 0.92, 0.012 * S, L.pouchD * 1.06, 0.0035 * S, 2, 2.4), matCordura);
            flapTop.position.set(0, 0.012 * S, L.pouchD * 0.48);
            const flapDrop = makeMesh('pouch_flap_l_front', makeRoundedBox(L.pouchW * 0.86, 0.056 * S, 0.011 * S, 0.0035 * S, 2, 2.4), matCordura);
            flapDrop.position.set(0, -0.014 * S, L.pouchD * 0.96);
            const flapPull = makeMesh('pouch_flap_l_tab', makeRoundedBox(0.020 * S, 0.020 * S, 0.009 * S, 0.003 * S, 2, 2.3), matBrass);
            flapPull.position.set(0, -0.044 * S, L.pouchD * 0.98);
            flapOff.add(flapTop, flapDrop, flapPull);
        } else {
            const retCord = makeMesh(
                `pouch_ret_tab_${i + 1}`,
                makeRoundedBox(L.pouchW * 0.42, 0.012 * S, L.pouchD * 0.82, 0.003 * S, 2, 2.3),
                matWebbing
            );
            retCord.position.set(0, L.pouchH * 0.56, 0);
            pouchGrp.add(retCord);
        }
    }

    // 5. Rear Hero Focal (-Z): IFAK Medkit Pouch with Hinged Lid (`lid_pivot`)
    const medkitGrp = markNamedPart(makeGroup('rear_ifak_medkit'));
    medkitGrp.position.set(0, -0.006 * S, -(L.outerRz + L.medkitD * 0.50));
    animGroup.add(medkitGrp);

    const medkitBody = makeMesh(
        'ifak_medkit_body',
        makeRecessedPanel(L.medkitW, L.medkitH, L.medkitD, 0.010 * S, 0.014 * S, 0.004 * S, { face: '+y' }),
        matCordura
    );
    const medkitBridgeL = makeMesh('ifak_molle_strap_l', makeRoundedBox(0.022 * S, L.beltH * 0.94, 0.018 * S, 0.003 * S, 2, 2.3), matWebbing);
    medkitBridgeL.position.set(-0.036 * S, 0.006 * S, L.medkitD * 0.5 + 0.004 * S);
    const medkitBridgeR = makeMesh('ifak_molle_strap_r', makeRoundedBox(0.022 * S, L.beltH * 0.94, 0.018 * S, 0.003 * S, 2, 2.3), matWebbing);
    medkitBridgeR.position.set(0.036 * S, 0.006 * S, L.medkitD * 0.5 + 0.004 * S);
    const medkitBandage = makeMesh('ifak_bandage_roll', makeLatheProfile([[0, -0.036 * S], [0.018 * S, -0.036 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 12), matDumpCloth);
    medkitBandage.rotation.z = Math.PI * 0.5;
    medkitBandage.position.set(0, 0.026 * S, 0);
    const medkitBuckle = makeMesh('ifak_clasp_buckle', makeRoundedBox(0.026 * S, 0.028 * S, 0.012 * S, 0.003 * S, 2, 2.4), matKydex);
    medkitBuckle.position.set(0, -0.024 * S, -(L.medkitD * 0.5 + 0.005 * S));
    medkitGrp.add(medkitBody, medkitBridgeL, medkitBridgeR, medkitBandage, medkitBuckle);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', medkitGrp, [0, L.medkitH * 0.48, L.medkitD * 0.42], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 100] }, defaultOpenRatio: 0
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openAmount * 1.35, 0, 0] });
    const medkitLidTop = makeMesh('ifak_lid_top', makeRoundedBox(L.medkitW * 0.98, 0.014 * S, L.medkitD * 1.06, 0.004 * S, 2, 2.4), matCordura);
    medkitLidTop.position.set(0, 0.007 * S, -L.medkitD * 0.46);
    const medkitLidFront = makeMesh('ifak_lid_flap', makeRoundedBox(L.medkitW * 0.94, 0.062 * S, 0.012 * S, 0.004 * S, 2, 2.4), matCordura);
    medkitLidFront.position.set(0, -0.024 * S, -L.medkitD * 0.96);
    const medkitPullTab = makeMesh('ifak_pull_tab', makeRoundedBox(0.024 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.3), matBrass);
    medkitPullTab.position.set(0, -0.056 * S, -L.medkitD * 0.98);
    lidOffset.add(medkitLidTop, medkitLidFront, medkitPullTab);

    mountSurfaceDecal('decal_ifak_patch', medkitLidFront, matDecalIfak, [L.medkitW * 0.72, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOffset
    });

    // 6. Asymmetric Rear Accents: Rear-Right Dump Pouch + Chem-Light Beacon, Rear-Left Flashbang Canister
    const dumpAng = -2.42;
    const dumpPt = evalBeltPt(dumpAng, L.outerRx + 0.032 * S, L.outerRz + 0.032 * S, -0.034 * S);
    const dumpGroup = markNamedPart(makeGroup('rear_dump_pouch'));
    dumpGroup.position.set(dumpPt[0], dumpPt[1], dumpPt[2]);
    dumpGroup.rotation.y = evalBeltYaw(dumpAng, L.outerRx, L.outerRz);
    animGroup.add(dumpGroup);

    const dumpSack = makeMesh('dump_pouch_sack', makeRoundedBox(0.096 * S, 0.112 * S, 0.056 * S, 0.016 * S, 2, 2.5, 0.86), matDumpCloth);
    const dumpCollar = makeMesh('dump_pouch_collar', makeRoundedBox(0.088 * S, 0.024 * S, 0.048 * S, 0.008 * S, 2, 2.4), matWebbing);
    dumpCollar.position.set(0, 0.054 * S, -0.002 * S);
    const dumpBridge = makeMesh('dump_pouch_hanger', makeRoundedBox(0.054 * S, 0.048 * S, 0.020 * S, 0.004 * S, 2, 2.3), matWebbing);
    dumpBridge.position.set(0, 0.040 * S, -0.030 * S);
    const chemLight = makeMesh(
        'tactical_chemlight_beacon',
        makeLatheProfile([[0, -0.038 * S], [L.rBeacon, -0.038 * S], [L.rBeacon, 0.038 * S], [L.rBeacon * 0.55, 0.046 * S], [0, 0.046 * S]], 12),
        matBeacon,
        false
    );
    chemLight.position.set(-0.048 * S, 0.018 * S, 0.024 * S);
    chemLight.rotation.z = 0.14;
    const chemCap = makeMesh('chemlight_clip_cap', makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.3), matKydex);
    chemCap.position.set(-0.051 * S, 0.052 * S, 0.022 * S);
    dumpGroup.add(dumpSack, dumpCollar, dumpBridge, chemLight, chemCap);

    // Rear-Left Tactical Canister & Carabiner
    const canAng = 2.60;
    const canPt = evalBeltPt(canAng, L.outerRx + 0.026 * S, L.outerRz + 0.026 * S, -0.012 * S);
    const canGroup = markNamedPart(makeGroup('tactical_canister_rig'));
    canGroup.position.set(canPt[0], canPt[1], canPt[2]);
    canGroup.rotation.y = evalBeltYaw(canAng, L.outerRx, L.outerRz);
    animGroup.add(canGroup);

    const canisterMesh = makeMesh(
        'utility_canister_body',
        makeLatheProfile([
            [0, -0.046 * S], [L.rCanister * 0.92, -0.046 * S], [L.rCanister, -0.036 * S],
            [L.rCanister, 0.036 * S], [L.rCanister * 0.72, 0.046 * S], [L.rCanister * 0.58, 0.056 * S], [0, 0.056 * S]
        ], 14),
        matMetal
    );
    const canisterBand = makeMesh(
        'utility_canister_band',
        makeLatheProfile([[L.rCanister * 0.98, -0.014 * S], [L.rCanister * 1.12, -0.014 * S], [L.rCanister * 1.12, 0.014 * S], [L.rCanister * 0.98, 0.014 * S]], 14),
        matBrass
    );
    const canisterRing = makeMesh('utility_pull_ring', new THREE.TorusGeometry(0.011 * S, 0.0024 * S, 6, 12), matBrass);
    canisterRing.position.set(0.014 * S, 0.052 * S, 0.014 * S);
    const canisterClip = makeMesh('utility_canister_clip', makeRoundedBox(0.022 * S, 0.056 * S, 0.018 * S, 0.004 * S, 2, 2.3), matWebbing);
    canisterClip.position.set(0, 0.014 * S, -0.024 * S);
    canGroup.add(canisterMesh, canisterBand, canisterRing, canisterClip);

    // 7. Right Hip (-X): Articulated Drop-Leg Polymer Holster OR Compact Multi-Tool Sheath
    let holsterSocketHost = animGroup;
    let holsterSocketPos = [-(L.outerRx + 0.028 * S), -0.012 * S, 0.018 * S];

    if (hasDropHolster) {
        const hangerAnchor = [-(L.outerRx + 0.008 * S), -0.022 * S, 0.014 * S];
        const hangerShroud = makeMesh('holster_belt_hanger', makeRoundedBox(0.022 * S, 0.096 * S, 0.068 * S, 0.005 * S, 2, 2.4), matWebbing);
        hangerShroud.position.set(hangerAnchor[0] + 0.004 * S, 0.002 * S, hangerAnchor[2]);
        const hangerBuckle = makeMesh('holster_hanger_buckle', makeRoundedBox(0.024 * S, 0.032 * S, 0.044 * S, 0.004 * S, 2, 2.4), matKydex);
        hangerBuckle.position.set(hangerAnchor[0] - 0.006 * S, -0.044 * S, hangerAnchor[2]);
        animGroup.add(hangerShroud, hangerBuckle);

        const holsterPivot = markNamedPart(mountPivotAtLocal('holster_sway_pivot', animGroup, [hangerAnchor[0] - 0.006 * S, -0.046 * S, hangerAnchor[2]], {
            role: 'holster_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['z', 'x'], limitsDeg: { z: [-18, 6], x: [-20, 20] }
        }));
        holsterSocketHost = holsterPivot;
        holsterSocketPos = [-0.028 * S, -0.105 * S, 0.0];

        const dropStrut = makeStrutBetween('holster_drop_strap', [0, 0.010 * S, 0], [-0.010 * S, L.holsterDropY + 0.055 * S, 0], [0.010 * S, 0.010 * S], matWebbing, { parent: holsterPivot });
        dropStrut.scale.z = 2.4;

        const thighPlate = makeMesh('holster_thigh_shroud', makeRoundedBox(0.020 * S, 0.148 * S, 0.106 * S, 0.006 * S, 2, 2.4), matKydex);
        thighPlate.position.set(-0.010 * S, L.holsterDropY + 0.040 * S, 0);

        const kydexShell = makeMesh(
            'kydex_holster_shell',
            makeRecessedPanel(0.048 * S, 0.128 * S, 0.074 * S, 0.008 * S, 0.014 * S, 0.004 * S, { face: '+y' }),
            matKydex
        );
        kydexShell.position.set(-0.032 * S, L.holsterDropY + 0.046 * S, 0.004 * S);

        const retentionHood = makeMesh('holster_retention_hood', makeRoundedBox(0.052 * S, 0.022 * S, 0.036 * S, 0.004 * S, 2, 2.4), matMetal);
        retentionHood.position.set(-0.032 * S, L.holsterDropY + 0.112 * S, -0.006 * S);

        const screwTop = makeMesh('holster_screw_top', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 8), matBrass);
        screwTop.rotation.z = Math.PI * 0.5;
        screwTop.position.set(-0.058 * S, L.holsterDropY + 0.072 * S, 0.022 * S);
        const screwBot = makeMesh('holster_screw_bot', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 8), matBrass);
        screwBot.rotation.z = Math.PI * 0.5;
        screwBot.position.set(-0.058 * S, L.holsterDropY + 0.022 * S, 0.022 * S);

        holsterPivot.add(thighPlate, kydexShell, retentionHood, screwTop, screwBot);

        // Dual horizontal thigh straps wrapping around right leg volume
        for (const [sIdx, yOff] of [0.074 * S, 0.004 * S].entries()) {
            const strapPts = [];
            const strapSeg = 20;
            for (let j = 0; j < strapSeg; j++) {
                const a = (j / strapSeg) * Math.PI * 2;
                strapPts.push([
                    L.thighRx * 0.92 + Math.cos(a) * L.thighRx,
                    L.holsterDropY + yOff,
                    Math.sin(a) * L.thighRz
                ]);
            }
            const tStrap = makeMesh(
                `holster_thigh_strap_${sIdx + 1}`,
                makeTaperedTube(strapPts, 0.0045 * S, 24, 6, { profile: 'strap', aspect: 4.8, closed: true, normalHint: [0, 1, 0] }),
                matWebbing
            );
            const tBuckle = makeMesh(`thigh_strap_buckle_${sIdx + 1}`, makeRoundedBox(0.014 * S, 0.028 * S, 0.026 * S, 0.003 * S, 2, 2.3), matMetal);
            tBuckle.position.set(-0.012 * S, L.holsterDropY + yOff, 0.054 * S);
            holsterPivot.add(tStrap, tBuckle);
        }

        addCollider({
            name: 'col_drop_holster', type: 'box', parentNode: holsterPivot,
            center: [0.04 * S, L.holsterDropY + 0.04 * S, 0],
            halfExtents: [L.thighRx + 0.04 * S, 0.095 * S, L.thighRz + 0.02 * S], layer: 'equipment'
        });
    } else {
        const toolAng = -1.52;
        const toolPt = evalBeltPt(toolAng, L.outerRx + 0.020 * S, L.outerRz + 0.020 * S, -0.004 * S);
        const toolSheath = markNamedPart(makeGroup('right_multitool_sheath'));
        toolSheath.position.set(toolPt[0], toolPt[1], toolPt[2]);
        toolSheath.rotation.y = evalBeltYaw(toolAng, L.outerRx, L.outerRz);
        const sheathBody = makeMesh('multitool_sheath_body', makeRoundedBox(0.042 * S, 0.096 * S, 0.028 * S, 0.006 * S, 2, 2.4), matCordura);
        const sheathSnap = makeMesh('multitool_sheath_snap', makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.003 * S, 2, 2.3), matBrass);
        sheathSnap.position.set(0, 0.022 * S, 0.015 * S);
        const dRing = makeMesh('right_hip_dring', new THREE.TorusGeometry(0.016 * S, 0.0032 * S, 6, 12), matBrass);
        dRing.position.set(0.046 * S, -0.028 * S, -0.004 * S);
        toolSheath.add(sheathBody, sheathSnap, dRing);
        animGroup.add(toolSheath);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'ammo_quiver',
        envelope: { innerRx: Number(L.innerRx.toFixed(4)), innerRz: Number(L.innerRz.toFixed(4)) }
    });
    addSocket('hip_holster_r', holsterSocketHost, holsterSocketPos, [0, 0, 0], { accepts: ['weapon_ranged', 'tool'] });
    addSocket('belt_pouch_l', primaryLeftPouchHost, [0, L.pouchH * 0.56, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', medkitGrp, [0, L.medkitH * 0.45, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_belt_front', type: 'box', parentNode: animGroup,
        center: [0, 0, L.outerRz + 0.012 * S],
        halfExtents: [L.outerRx * 0.92, L.beltH * 0.65, 0.032 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_back', type: 'box', parentNode: animGroup,
        center: [0, -0.012 * S, -(L.outerRz + L.medkitD * 0.55)],
        halfExtents: [L.outerRx * 0.95, 0.072 * S, 0.048 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_left', type: 'box', parentNode: animGroup,
        center: [L.outerRx + 0.030 * S, -0.006 * S, 0],
        halfExtents: [0.042 * S, 0.072 * S, L.outerRz * 0.92], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_right', type: 'box', parentNode: animGroup,
        center: [-(L.outerRx + 0.022 * S), -0.006 * S, 0],
        halfExtents: [0.032 * S, 0.062 * S, L.outerRz * 0.85], layer: 'equipment'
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