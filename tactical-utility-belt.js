// Asset: tactical_utility_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Host-envelope-aware MOLLE tactical warbelt with Cobra buckle, hinged utility pouches, rear IFAK, and asymmetric hip comms/holster.

export const meta = {
    id: 'tactical_utility_belt',
    name: 'Tactical Utility Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_waist', 'openable_pouches', 'modular_loadout'],
    sceneTags: ['tactical', 'belt', 'wearable', 'military', 'scifi', 'utility', 'pouch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'specops_noir', 'desert_coyote'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRadioAndHolster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Tactical Loadout',
            values: { colorway: 'ranger_olive', fitClearance: 1.0, pouchCount: 4, openAmount: 0.0, hasRadioAndHolster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Minimalist',
            values: { colorway: 'specops_noir', fitClearance: 0.9, pouchCount: 2, openAmount: 0.0, hasRadioAndHolster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Patrol Rig',
            values: { colorway: 'desert_coyote', fitClearance: 1.15, pouchCount: 6, openAmount: 0.2, hasRadioAndHolster: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Open Pouches',
            values: { colorway: 'specops_noir', fitClearance: 1.05, pouchCount: 4, openAmount: 0.8, hasRadioAndHolster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Six-Pouch Rig',
            values: { colorway: 'desert_coyote', fitClearance: 1.0, pouchCount: 6, openAmount: 0.4, hasRadioAndHolster: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'field_comms_backpack', 'modular_plate_carrier', 'night_vision_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'specops_noir', 'desert_coyote'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const pouchCount = clampInt(options.pouchCount, 2, 6, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRadioAndHolster = options.hasRadioAndHolster !== undefined ? Boolean(options.hasRadioAndHolster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, openAmount, hasRadioAndHolster, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            cordura: '#3E5641',
            trim: '#4A3828',
            polymer: '#2F353C',
            metal: '#3A414A',
            brass: '#D4A24C',
            glow: '#00E5FF',
            ifak: '#C93B4B'
        },
        specops_noir: {
            cordura: '#2E333B',
            trim: '#1F2329',
            polymer: '#3A414A',
            metal: '#525964',
            brass: '#B8C4D0',
            glow: '#00E5FF',
            ifak: '#C93B4B'
        },
        desert_coyote: {
            cordura: '#B59467',
            trim: '#6E4F32',
            polymer: '#4B443B',
            metal: '#44484E',
            brass: '#D4A24C',
            glow: '#FF9E2C',
            ifak: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        waistRx: Math.max(0.185, (clr.torsoHalfW || 0.21) * 0.90) * fitClearance * S,
        waistRz: Math.max(0.145, (clr.torsoDepth || 0.24) * 0.62) * fitClearance * S,
        beltH: 0.088 * S,
        beltThick: 0.024 * S,
        webbingH: 0.052 * S,
        webbingThick: 0.009 * S,
        buckleW: 0.118 * S,
        buckleH: 0.074 * S,
        buckleD: 0.028 * S,
        pouchW: 0.092 * S,
        pouchH: 0.128 * S,
        pouchD: 0.056 * S,
        ifakW: 0.138 * S,
        ifakH: 0.112 * S,
        ifakD: 0.062 * S,
        radioW: 0.068 * S,
        radioH: 0.132 * S,
        radioD: 0.046 * S,
        holsterW: 0.052 * S,
        holsterH: 0.148 * S,
        holsterD: 0.084 * S,
        pouchCount,
        hasRadioAndHolster
    });

    const matCordura = makeMat('mat_belt_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.03, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_belt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matPolymer = makeMat('mat_belt_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_belt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_belt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIfakAccent = makeMat('mat_ifak_accent', 'cloth_accent', {
        color: pal.ifak, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_belt_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBuckle = makeCanvasDecal('decal_cobra_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('18kN // TAC', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.3 });

    const decalIfak = makeCanvasDecal('decal_ifak_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.roundRect(16, 16, w - 32, h - 32, 24);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.41, h * 0.22, w * 0.18, h * 0.56);
        ctx.fillRect(w * 0.22, h * 0.41, w * 0.56, h * 0.18);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.04 });

    const decalRadioScreen = makeCanvasDecal('decal_radio_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#10242A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CH-04', 22, h * 0.36, w - 44);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('148.50 MHz', 22, h * 0.70, w - 44);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.10,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_belt_cordura) matByName.mat_belt_cordura.color.set(p.cordura);
        if (matByName.mat_belt_trim) matByName.mat_belt_trim.color.set(p.trim);
        if (matByName.mat_belt_polymer) matByName.mat_belt_polymer.color.set(p.polymer);
        if (matByName.mat_belt_metal) matByName.mat_belt_metal.color.set(p.metal);
        if (matByName.mat_belt_brass) matByName.mat_belt_brass.color.set(p.brass);
        if (matByName.mat_belt_glow) {
            matByName.mat_belt_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_belt_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_belt_glow, p.glow, 1.45);
        }
    });

    const evalBeltPoint = (angRad, radialExtra = 0) => {
        const s = Math.sin(angRad);
        const c = Math.cos(angRad);
        const rx = L.waistRx + radialExtra;
        const rz = L.waistRz + radialExtra;
        const nx = s / rx;
        const nz = c / rz;
        const yaw = Math.atan2(nx, nz);
        return { x: rx * s, z: rz * c, yaw };
    };

    const makeRoundedSection = (h, t) => {
        const hh = h * 0.5;
        const ht = t * 0.5;
        const ch = Math.min(hh, ht) * 0.38;
        return [
            [hh - ch, ht], [hh, ht - ch], [hh, -ht + ch], [hh - ch, -ht],
            [-hh + ch, -ht], [-hh, -ht + ch], [-hh, ht - ch], [-hh + ch, ht]
        ];
    };

    const loopPts = [];
    const webPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        const pMain = evalBeltPoint(a, 0);
        const pWeb = evalBeltPoint(a, L.beltThick * 0.5 + L.webbingThick * 0.32);
        loopPts.push([pMain.x, 0, pMain.z]);
        webPts.push([pWeb.x, 0, pWeb.z]);
    }

    const beltMainGeo = makeLoftSurface(loopPts, [
        { t: 0, profile: makeRoundedSection(L.beltH, L.beltThick) },
        { t: 1, profile: makeRoundedSection(L.beltH, L.beltThick) }
    ], { closed: true, tubularSeg: 36, normalHint: [0, 1, 0] });
    const beltMain = markNamedPart(makeMesh('warbelt_padded_core', beltMainGeo, matCordura));
    animGroup.add(beltMain);

    const webGeo = makeLoftSurface(webPts, [
        { t: 0, profile: makeRoundedSection(L.webbingH, L.webbingThick) },
        { t: 1, profile: makeRoundedSection(L.webbingH, L.webbingThick) }
    ], { closed: true, tubularSeg: 36, normalHint: [0, 1, 0] });
    const beltWebbing = markNamedPart(makeMesh('warbelt_molle_webbing', webGeo, matTrim));
    animGroup.add(beltWebbing);

    const molleAnglesDeg = [-155, -130, -105, -75, -35, 35, 75, 105, 130, 155];
    for (let i = 0; i < molleAnglesDeg.length; i++) {
        const ang = (molleAnglesDeg[i] * Math.PI) / 180;
        const pt = evalBeltPoint(ang, L.beltThick * 0.5 + L.webbingThick * 0.65);
        const loop = makeMesh(`molle_bartack_${i + 1}`, makeRoundedBox(0.014 * S, L.beltH * 0.92, 0.012 * S, 0.003 * S, 2, 2.3), matTrim);
        loop.position.set(pt.x, 0, pt.z);
        loop.rotation.y = pt.yaw;
        animGroup.add(loop);
    }

    const dRingAnglesDeg = [-145, -30, 30, 145];
    for (let i = 0; i < dRingAnglesDeg.length; i++) {
        const ang = (dRingAnglesDeg[i] * Math.PI) / 180;
        const pt = evalBeltPoint(ang, L.beltThick * 0.5 + 0.008 * S);
        const dGrp = makeGroup(`d_ring_mount_${i + 1}`);
        dGrp.position.set(pt.x, -L.beltH * 0.42, pt.z);
        dGrp.rotation.y = pt.yaw;
        const tab = makeMesh(`d_ring_tab_${i + 1}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.3), matTrim);
        tab.position.set(0, 0.010 * S, -0.002 * S);
        const ringGeo = makeTaperedTube([
            [-0.013 * S, 0, 0], [-0.013 * S, -0.022 * S, 0.004 * S],
            [0.013 * S, -0.022 * S, 0.004 * S], [0.013 * S, 0, 0]
        ], 0.0042 * S, 12, 6, { closed: true });
        const ring = makeMesh(`d_ring_loop_${i + 1}`, ringGeo, matMetal);
        dGrp.add(tab, ring);
        animGroup.add(dGrp);
    }

    // Front Cobra Quick-Release Buckle (+Z)
    const buckleAnchor = evalBeltPoint(0, L.beltThick * 0.5 + L.webbingThick * 0.45);
    const buckleGroup = markNamedPart(makeGroup('cobra_buckle_assembly'));
    buckleGroup.position.set(buckleAnchor.x, 0, buckleAnchor.z);
    animGroup.add(buckleGroup);

    const buckleBody = makeMesh('cobra_buckle_body', makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.012 * S, 0.007 * S, 0.005 * S, { face: '+z' }), matMetal);
    buckleBody.position.set(0, 0, L.buckleD * 0.35);
    const bucklePlate = makeMesh('cobra_buckle_plate', makeRoundedBox(L.buckleW * 0.72, L.buckleH * 0.68, 0.008 * S, 0.002 * S, 2, 2.2), matPolymer);
    bucklePlate.position.set(0, 0, L.buckleD * 0.52);
    mountSurfaceDecal('cobra_buckle_decal', bucklePlate, decalBuckle, [L.buckleW * 0.64, L.buckleH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: buckleGroup
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const ear = makeMesh(`cobra_release_ear_${idx + 1}`, makeRoundedBox(0.024 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        ear.position.set(sgn * (L.buckleW * 0.48), L.buckleH * 0.34, L.buckleD * 0.38);
        const earBot = makeMesh(`cobra_release_ear_bot_${idx + 1}`, makeRoundedBox(0.024 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        earBot.position.set(sgn * (L.buckleW * 0.48), -L.buckleH * 0.34, L.buckleD * 0.38);
        const keeper = makeMesh(`buckle_keeper_${idx + 1}`, makeRoundedBox(0.022 * S, L.beltH * 0.96, 0.022 * S, 0.005 * S, 2, 2.3), matTrim);
        keeper.position.set(sgn * (L.buckleW * 0.66), 0, -0.002 * S);
        buckleGroup.add(ear, earBot, keeper);
    }
    const bucklePip = makeMesh('cobra_status_pip', makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.2), matGlow, false);
    bucklePip.position.set(0, L.buckleH * 0.40, L.buckleD * 0.72);
    buckleGroup.add(buckleBody, bucklePlate, bucklePip);

    // Front-Side Articulated Hinged Utility Pouches (Always present: left +X & right -X)
    for (const [side, angDeg] of [['l', 48], ['r', -48]]) {
        const ang = (angDeg * Math.PI) / 180;
        const pt = evalBeltPoint(ang, L.beltThick * 0.45);
        const mount = markNamedPart(makeGroup(`utility_pouch_mount_${side}`));
        mount.position.set(pt.x, -0.012 * S, pt.z);
        mount.rotation.y = pt.yaw;
        animGroup.add(mount);

        const body = makeMesh(`utility_pouch_body_${side}`, makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.010 * S, 0.036 * S, 0.007 * S, { face: '+y' }), matCordura);
        body.position.set(0, 0, L.pouchD * 0.45);

        const molleBand = makeMesh(`utility_pouch_band_${side}`, makeRoundedBox(L.pouchW + 0.008 * S, 0.022 * S, L.pouchD + 0.008 * S, 0.005 * S, 2, 2.3), matTrim);
        molleBand.position.set(0, -L.pouchH * 0.14, L.pouchD * 0.45);

        const magInsert = makeMesh(`utility_pouch_mag_${side}`, makeRoundedBox(L.pouchW * 0.64, L.pouchH * 0.86, L.pouchD * 0.52, 0.006 * S, 2, 2.2), matPolymer);
        magInsert.position.set(0, L.pouchH * 0.12, L.pouchD * 0.45);
        const magFloor = makeMesh(`utility_pouch_mag_cap_${side}`, makeRoundedBox(L.pouchW * 0.68, 0.014 * S, L.pouchD * 0.56, 0.004 * S, 2, 2.2), matBrass);
        magFloor.position.set(0, L.pouchH * 0.56, L.pouchD * 0.45);

        mount.add(body, molleBand, magInsert, magFloor);

        const flapPivot = markNamedPart(mountPivotAtLocal(`flap_${side}_pivot`, mount, [0, L.pouchH * 0.50, 0.006 * S], {
            role: 'pouch_flap',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-110, 0] },
            defaultOpenRatio: openAmount
        }));
        const flapOffset = makeOffsetGroup(flapPivot, `flap_${side}_offset`, { rot: [-openAmount * 1.48, 0, 0] });

        const flapTop = makeMesh(`pouch_flap_top_${side}`, makeRoundedBox(L.pouchW + 0.010 * S, 0.018 * S, L.pouchD + 0.014 * S, 0.006 * S, 2, 2.4), matCordura);
        flapTop.position.set(0, 0.008 * S, L.pouchD * 0.50);

        const flapFront = makeMesh(`pouch_flap_tongue_${side}`, makeRoundedBox(L.pouchW * 0.88, L.pouchH * 0.46, 0.014 * S, 0.005 * S, 2, 2.4), matCordura);
        flapFront.position.set(0, -L.pouchH * 0.20, L.pouchD * 0.98);

        const flapTrim = makeMesh(`pouch_flap_strap_${side}`, makeRoundedBox(0.024 * S, L.pouchH * 0.44, 0.016 * S, 0.004 * S, 2, 2.3), matTrim);
        flapTrim.position.set(0, -L.pouchH * 0.22, L.pouchD * 1.02);

        const snapStud = makeMesh(`pouch_flap_stud_${side}`, makeLatheProfile([
            [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.006 * S], [0.005 * S, 0.009 * S], [0, 0.009 * S]
        ], 10), matBrass);
        snapStud.rotation.x = Math.PI * 0.5;
        snapStud.position.set(0, -L.pouchH * 0.34, L.pouchD * 1.08);

        flapOffset.add(flapTop, flapFront, flapTrim, snapStud);
    }

    // Rear-Side Modular Double-Mag Pouches (when pouchCount >= 4)
    if (L.pouchCount >= 4) {
        for (const [side, angDeg] of [['l', 132], ['r', -132]]) {
            const ang = (angDeg * Math.PI) / 180;
            const pt = evalBeltPoint(ang, L.beltThick * 0.44);
            const grp = makeGroup(`rear_mag_pouch_${side}`);
            grp.position.set(pt.x, -0.008 * S, pt.z);
            grp.rotation.y = pt.yaw;
            animGroup.add(grp);

            const shell = makeMesh(`rear_mag_shell_${side}`, makeRoundedBox(L.pouchW * 0.94, L.pouchH * 0.92, L.pouchD * 0.88, 0.010 * S, 2, 2.4), matCordura);
            shell.position.set(0, 0, L.pouchD * 0.42);
            const insert = makeMesh(`rear_mag_insert_${side}`, makeRoundedBox(L.pouchW * 0.66, L.pouchH * 0.98, L.pouchD * 0.48, 0.006 * S, 2, 2.2), matPolymer);
            insert.position.set(0, 0.016 * S, L.pouchD * 0.42);
            const bungee = makeMesh(`rear_mag_bungee_${side}`, makeTaperedTube([
                [-L.pouchW * 0.36, L.pouchH * 0.20, L.pouchD * 0.84],
                [0, L.pouchH * 0.62, L.pouchD * 0.50],
                [L.pouchW * 0.36, L.pouchH * 0.20, L.pouchD * 0.84]
            ], 0.004 * S, 12, 6), matTrim);
            const pullTab = makeMesh(`rear_mag_pull_${side}`, makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.3), matBrass);
            pullTab.position.set(0, L.pouchH * 0.62, L.pouchD * 0.52);
            grp.add(shell, insert, bungee, pullTab);
        }
    }

    // Extra Mid-Flank Cylindrical Canister Pouches (when pouchCount >= 6)
    if (L.pouchCount >= 6) {
        for (const [side, angDeg] of [['l', 108], ['r', -108]]) {
            const ang = (angDeg * Math.PI) / 180;
            const pt = evalBeltPoint(ang, L.beltThick * 0.44);
            const grp = makeGroup(`canister_pouch_${side}`);
            grp.position.set(pt.x, -0.010 * S, pt.z);
            grp.rotation.y = pt.yaw;
            animGroup.add(grp);

            const rCan = 0.024 * S;
            const canGeo = makeLatheProfile([
                [0, -0.056 * S], [rCan * 0.92, -0.056 * S], [rCan, -0.048 * S],
                [rCan, 0.042 * S], [rCan * 0.78, 0.052 * S], [rCan * 0.78, 0.062 * S], [0, 0.062 * S]
            ], 12);
            const can = makeMesh(`canister_body_${side}`, canGeo, matPolymer);
            can.position.set(0, 0.006 * S, rCan * 1.15);
            const collar = makeMesh(`canister_collar_${side}`, makeRoundedBox(rCan * 2.3, 0.056 * S, rCan * 2.1, 0.008 * S, 2, 2.4), matCordura);
            collar.position.set(0, -0.012 * S, rCan * 1.05);
            const pinRing = makeMesh(`canister_pin_${side}`, makeLatheProfile([
                [0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]
            ], 8), matBrass);
            pinRing.position.set(0, 0.068 * S, rCan * 1.15);
            grp.add(can, collar, pinRing);
        }
    }

    // Rear Center IFAK Trauma Medkit Pack (-Z, Back-3/4 Hero Focal)
    const ifakAnchor = evalBeltPoint(Math.PI, L.beltThick * 0.45);
    const ifakMount = markNamedPart(makeGroup('rear_ifak_assembly'));
    ifakMount.position.set(ifakAnchor.x, -0.004 * S, ifakAnchor.z);
    ifakMount.rotation.y = Math.PI;
    animGroup.add(ifakMount);

    const ifakBody = makeMesh('ifak_main_case', makeRecessedPanel(L.ifakW, L.ifakH, L.ifakD, 0.012 * S, 0.028 * S, 0.009 * S, { face: '+z' }), matCordura);
    ifakBody.position.set(0, 0, L.ifakD * 0.45);

    const ifakInnerRoll = makeMesh('ifak_bandage_roll', makeRoundedBox(L.ifakW * 0.72, L.ifakH * 0.64, L.ifakD * 0.45, 0.008 * S, 2, 2.4), matIfakAccent);
    ifakInnerRoll.position.set(0, 0, L.ifakD * 0.48);

    const ifakHandle = makeMesh('ifak_top_handle', makeTaperedTube([
        [-L.ifakW * 0.28, L.ifakH * 0.48, L.ifakD * 0.40],
        [-L.ifakW * 0.22, L.ifakH * 0.68, L.ifakD * 0.45],
        [L.ifakW * 0.22, L.ifakH * 0.68, L.ifakD * 0.45],
        [L.ifakW * 0.28, L.ifakH * 0.48, L.ifakD * 0.40]
    ], 0.007 * S, 12, 6), matIfakAccent);

    ifakMount.add(ifakBody, ifakInnerRoll, ifakHandle);

    const ifakLidPivot = markNamedPart(mountPivotAtLocal('ifak_lid_pivot', ifakMount, [0, -L.ifakH * 0.46, L.ifakD * 0.88], {
        role: 'medkit_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 95] },
        defaultOpenRatio: openAmount * 0.5
    }));
    const ifakLidOffset = makeOffsetGroup(ifakLidPivot, 'ifak_lid_offset', { rot: [openAmount * 0.78, 0, 0] });

    const ifakFrontDoor = makeMesh('ifak_lid_panel', makeRoundedBox(L.ifakW * 0.96, L.ifakH * 0.94, 0.016 * S, 0.006 * S, 2, 2.4), matCordura);
    ifakFrontDoor.position.set(0, L.ifakH * 0.46, 0.004 * S);
    mountSurfaceDecal('ifak_cross_decal', ifakFrontDoor, decalIfak, [L.ifakW * 0.44, L.ifakW * 0.44], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: ifakLidOffset
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const cStrap = makeMesh(`ifak_compress_strap_${idx + 1}`, makeRoundedBox(0.018 * S, L.ifakH * 0.92, 0.018 * S, 0.004 * S, 2, 2.3), matTrim);
        cStrap.position.set(sgn * (L.ifakW * 0.34), L.ifakH * 0.46, 0.006 * S);
        ifakLidOffset.add(cStrap);
    }
    ifakLidOffset.add(ifakFrontDoor);

    // Rear Tactical Chem-Light / Strobe Beacon (next to IFAK)
    const chemPt = evalBeltPoint((158 * Math.PI) / 180, L.beltThick * 0.52);
    const chemGrp = makeGroup('tactical_chemlight_mount');
    chemGrp.position.set(chemPt.x, 0.004 * S, chemPt.z);
    chemGrp.rotation.y = chemPt.yaw;
    const chemStick = makeMesh('tactical_chemlight_tube', makeLatheProfile([
        [0, -0.046 * S], [0.008 * S, -0.046 * S], [0.008 * S, 0.044 * S], [0.005 * S, 0.052 * S], [0, 0.052 * S]
    ], 10), matGlow, false);
    chemStick.position.set(0, 0, 0.010 * S);
    const chemLoop = makeMesh('tactical_chemlight_clip', makeRoundedBox(0.022 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.3), matPolymer);
    chemLoop.position.set(0, 0, 0.006 * S);
    chemGrp.add(chemStick, chemLoop);
    animGroup.add(chemGrp);

    // Macro Asymmetric Hip Loadout (hasRadioAndHolster === true)
    if (L.hasRadioAndHolster) {
        // Left Hip (+X): Tactical Comms Radio
        const radioPt = evalBeltPoint((82 * Math.PI) / 180, L.beltThick * 0.45);
        const radioMount = markNamedPart(makeGroup('hip_comms_radio_l'));
        radioMount.position.set(radioPt.x, 0.008 * S, radioPt.z);
        radioMount.rotation.y = radioPt.yaw;
        animGroup.add(radioMount);

        const radioBody = makeMesh('comms_radio_chassis', makeRoundedBox(L.radioW, L.radioH, L.radioD, 0.009 * S, 2, 2.4), matPolymer);
        radioBody.position.set(0, 0, L.radioD * 0.50);

        const radioClip = makeMesh('comms_radio_pouch_strap', makeRoundedBox(L.radioW + 0.010 * S, 0.036 * S, L.radioD + 0.010 * S, 0.006 * S, 2, 2.3), matCordura);
        radioClip.position.set(0, -L.radioH * 0.18, L.radioD * 0.48);

        const radioGrille = makeMesh('comms_radio_speaker', makeRecessedPanel(L.radioW * 0.72, L.radioH * 0.28, 0.012 * S, 0.006 * S, 0.005 * S, 0.003 * S, { face: '+z' }), matMetal);
        radioGrille.position.set(0, -L.radioH * 0.22, L.radioD * 0.96);

        const radioScreenBezel = makeMesh('comms_radio_lcd_bezel', makeRoundedBox(L.radioW * 0.78, L.radioH * 0.28, 0.010 * S, 0.003 * S, 2, 2.2), matMetal);
        radioScreenBezel.position.set(0, L.radioH * 0.22, L.radioD * 0.94);
        mountSurfaceDecal('comms_radio_lcd_decal', radioScreenBezel, decalRadioScreen, [L.radioW * 0.68, L.radioH * 0.22], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: radioMount
        });

        const radioLed = makeMesh('comms_radio_status_led', makeRoundedBox(0.010 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.2), matGlow, false);
        radioLed.position.set(L.radioW * 0.28, L.radioH * 0.41, L.radioD * 0.98);

        const rKnob = 0.009 * S;
        const knobA = makeMesh('comms_radio_knob_vol', makeLatheProfile([
            [0, 0], [rKnob, 0], [rKnob, 0.016 * S], [rKnob * 0.85, 0.020 * S], [0, 0.020 * S]
        ], 10), matBrass);
        knobA.position.set(0.006 * S, L.radioH * 0.48, L.radioD * 0.50);

        const antGeo = makeTaperedTube([
            [-L.radioW * 0.26, L.radioH * 0.46, L.radioD * 0.48],
            [-L.radioW * 0.28, L.radioH * 0.46 + 0.095 * S, L.radioD * 0.42],
            [-L.radioW * 0.24, L.radioH * 0.46 + 0.185 * S, L.radioD * 0.34]
        ], [0.007 * S, 0.0045 * S, 0.0028 * S], 12, 6);
        const antenna = makeMesh('comms_radio_antenna', antGeo, matPolymer);

        radioMount.add(radioBody, radioClip, radioGrille, radioScreenBezel, radioLed, knobA, antenna);

        // Right Hip (-X): Angled Polymer Quick-Draw Holster + Tactical Flashlight
        const holPt = evalBeltPoint((-82 * Math.PI) / 180, L.beltThick * 0.46);
        const holsterMount = markNamedPart(makeGroup('hip_holster_assembly_r'));
        holsterMount.position.set(holPt.x, -0.036 * S, holPt.z);
        holsterMount.rotation.y = holPt.yaw;
        animGroup.add(holsterMount);

        const shroud = makeMesh('holster_drop_shroud', makeRoundedBox(L.holsterD * 0.86, 0.088 * S, 0.016 * S, 0.005 * S, 2, 2.3), matPolymer);
        shroud.position.set(0, 0.034 * S, 0.008 * S);

        const holsterShell = makeMesh('holster_kydex_shell', makeRoundedBox(L.holsterD, L.holsterH, L.holsterW, 0.012 * S, 2, 2.4, 0.82), matPolymer);
        holsterShell.position.set(0, -0.016 * S, L.holsterW * 0.56);
        holsterShell.rotation.z = -0.18;

        const retentionStrap = makeMesh('holster_retention_strap', makeRoundedBox(L.holsterD * 0.38, 0.022 * S, L.holsterW + 0.014 * S, 0.005 * S, 2, 2.3), matTrim);
        retentionStrap.position.set(0.010 * S, L.holsterH * 0.34, L.holsterW * 0.56);
        retentionStrap.rotation.z = -0.18;

        for (let i = 0; i < 2; i++) {
            const screw = makeMesh(`holster_chicago_screw_${i + 1}`, makeLatheProfile([
                [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.005 * S], [0, 0.005 * S]
            ], 8), matBrass);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(0.026 * S, -0.040 * S + i * 0.044 * S, L.holsterW * 1.04);
            holsterMount.add(screw);
        }

        const rTorch = 0.015 * S;
        const torch = makeMesh('holster_side_flashlight', makeLatheProfile([
            [0, -0.058 * S], [rTorch * 0.86, -0.058 * S], [rTorch * 0.86, 0.026 * S],
            [rTorch * 1.15, 0.036 * S], [rTorch * 1.15, 0.056 * S], [0, 0.056 * S]
        ], 10), matMetal);
        torch.position.set(-L.holsterD * 0.58, 0.012 * S, L.holsterW * 0.48);

        holsterMount.add(shroud, holsterShell, retentionStrap, torch);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('hip_holster_r', animGroup, [-L.waistRx - 0.045 * S, -0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', animGroup, [L.waistRx + 0.045 * S, 0.01 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_belt_ring', type: 'box', parentNode: animGroup,
        center: [0, -0.008 * S, 0],
        halfExtents: [L.waistRx + 0.068 * S, L.pouchH * 0.60, L.waistRz + 0.072 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_ifak_rear', type: 'box', parentNode: ifakMount,
        center: [0, 0, L.ifakD * 0.50],
        halfExtents: [L.ifakW * 0.52, L.ifakH * 0.55, L.ifakD * 0.55],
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