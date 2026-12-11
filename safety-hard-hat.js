// Asset: safety_hard_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Industrial safety hard hat with flip-up polycarbonate face visor, clip-on LED headlamp, and hinged acoustic ear muffs.
// Sized for 1.75m character (headH = 0.42m) with host-envelope clearance and zeroed rest-pose hinge kinematics.

export const meta = {
    id: 'safety_hard_hat',
    name: 'Safety Hard Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'flip_visor', 'toggle_headlamp'],
    sceneTags: ['hard_hat', 'helmet', 'safety', 'construction', 'industrial', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'foreman_white', 'rescue_orange', 'site_blue'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasHeadlamp: { type: 'boolean', group: 'structure', default: true },
        hasEarMuffs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Safety Yellow', values: { colorway: 'safety_yellow', fitClearance: 1.05, openAmount: 0.0, hasHeadlamp: true, hasEarMuffs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Foreman Shell', values: { colorway: 'foreman_white', fitClearance: 0.95, openAmount: 0.0, hasHeadlamp: false, hasEarMuffs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Rescue Heavy', values: { colorway: 'rescue_orange', fitClearance: 1.15, openAmount: 0.6, hasHeadlamp: true, hasEarMuffs: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Beam', values: { colorway: 'safety_yellow', fitClearance: 1.05, openAmount: 0.2, hasHeadlamp: true, hasEarMuffs: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Engineer Visor Up', values: { colorway: 'site_blue', fitClearance: 1.1, openAmount: 1.0, hasHeadlamp: false, hasEarMuffs: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['construction_worker_chibi', 'high_vis_safety_vest', 'pneumatic_jackhammer', 'traffic_safety_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'foreman_white', 'rescue_orange', 'site_blue'], 'safety_yellow');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasHeadlamp = options.hasHeadlamp !== undefined ? Boolean(options.hasHeadlamp) : true;
    const hasEarMuffs = options.hasEarMuffs !== undefined ? Boolean(options.hasEarMuffs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasHeadlamp, hasEarMuffs, nightMode, scale: S });

    const PALETTES = {
        safety_yellow: { shell: '#F2B818', trim: '#2B3038', reflector: '#D8FF3D', muff: '#E3A410', badgeBg: '#1E232A', badgeInk: '#F2B818', led: '#FFF3C4' },
        foreman_white: { shell: '#EEF2F6', trim: '#343B46', reflector: '#FF9E2C', muff: '#2F6FD6', badgeBg: '#233247', badgeInk: '#FFFFFF', led: '#E6F7FF' },
        rescue_orange: { shell: '#E85B1C', trim: '#252A31', reflector: '#FFF04D', muff: '#D44810', badgeBg: '#1D2228', badgeInk: '#FF9E2C', led: '#FFF2CC' },
        site_blue: { shell: '#2667C9', trim: '#282E36', reflector: '#7CFF5B', muff: '#1D4F9E', badgeBg: '#1A2433', badgeInk: '#7CFF5B', led: '#D9F4FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', { headH, fitClearance, buildWidth: roleProfile.hostBuildWidth, hairVolume: 1.0 });
    const baseHeadRx = headH * 0.46;
    const shellExpand = clamp(Math.max(1.1 * fitClearance, (clr.innerRx || baseHeadRx * 1.1) / baseHeadRx), 1.06, 1.32, 1.14);

    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        shellExpand,
        shellOuterMul: shellExpand + 0.042,
        wallThick: 0.015 * S,
        brimWidth: 0.05 * S,
        crownRidge: 0.02 * S,
        browOverhang: 0.036 * S,
        visorPivotRelY: 0.04 * headH,
        visorPivotRelZ: 0.02 * headH,
        visorPivotY: -headH * 0.48 + 0.04 * headH,
        visorPivotZ: 0.02 * headH,
        templeX: baseHeadRx * (shellExpand + 0.042) + 0.008 * S,
        rTrunnion: 0.016 * S,
        rHeadlamp: 0.024 * S,
        rRatchet: 0.022 * S
    });

    const evalShellPt = (azDeg, elDeg, radialPush = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const len = Math.hypot(p[0], p[1], p[2]) || 1;
        const mul = L.shellOuterMul;
        return [
            p[0] * mul + (p[0] / len) * radialPush,
            p[1] * mul + (p[1] / len) * radialPush + L.headCenterY,
            p[2] * mul + (p[2] / len) * radialPush
        ];
    };

    const matShell = makeMat('mat_hat_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.38, clearcoatRoughness: 0.22,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0
    });
    const matTrim = makeMat('mat_hat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matCushion = makeMat('mat_hat_cushion', 'cloth_accent', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_hat_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.9
    });
    const matMuffCup = makeMat('mat_muff_cup', 'primary_surface', {
        color: pal.muff, roughness: 0.42, metalness: 0.06, clearcoat: 0.2, clearcoatRoughness: 0.32
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.1, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matReflector = makeMat('mat_hat_reflector', 'emissive_core', {
        color: pal.reflector, roughness: 0.28, metalness: 0.1,
        emissive: pal.reflector, emissiveIntensity: nightMode ? 0.9 : 0.08,
        dayEmissive: pal.reflector, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.reflector, nightEmissiveIntensity: 0.9, nightUseAccent: true
    });
    const matLed = makeMat('mat_headlamp_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.08,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_safety_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 34);
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = pal.badgeInk;
        ctx.stroke();

        ctx.fillStyle = pal.badgeInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.lineTo(w * 0.6, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.36);
        ctx.lineTo(w * 0.4, h * 0.52);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();

        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAFE-1', w * 0.5, h * 0.72, w * 0.72);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        if (matByName.mat_hat_shell) matByName.mat_hat_shell.color.set(p.shell);
        if (matByName.mat_hat_trim) matByName.mat_hat_trim.color.set(p.trim);
        if (matByName.mat_muff_cup) matByName.mat_muff_cup.color.set(p.muff);
        if (matByName.mat_hat_reflector) {
            matByName.mat_hat_reflector.color.set(p.reflector);
            setDayEmissive(matByName.mat_hat_reflector, p.reflector, 0.08);
            setNightEmissive(matByName.mat_hat_reflector, p.reflector, 0.9);
        }
        if (matByName.mat_headlamp_led) {
            matByName.mat_headlamp_led.color.set(p.led);
            setDayEmissive(matByName.mat_headlamp_led, p.led, 0.25);
            setNightEmissive(matByName.mat_headlamp_led, p.led, 1.65);
        }
    });

    const helmCfg = {
        style: 'hard_hat',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.05,
        sideExpand: L.shellExpand * 1.02,
        backExpand: L.shellExpand * 1.03,
        wallThick: L.wallThick,
        brimWidth: L.brimWidth,
        crownRidge: L.crownRidge,
        browOverhang: L.browOverhang,
        faceOpenHalfWDeg: 64,
        faceTopElevDeg: 18,
        faceBotElevDeg: -42,
        rimBevel: 0.008 * S
    };

    const shellMesh = markNamedPart(makeMesh('hard_hat_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(shellMesh);

    const centerRibPts = [
        evalShellPt(0, 32, -0.004 * S),
        evalShellPt(0, 56, 0.006 * S),
        evalShellPt(0, 82, 0.01 * S),
        evalShellPt(180, 78, 0.009 * S),
        evalShellPt(180, 52, 0.006 * S),
        evalShellPt(180, 26, -0.004 * S)
    ];
    const centerRib = markNamedPart(makeMesh('crown_center_rib', makeTaperedTube(
        centerRibPts,
        [0.012 * S, 0.022 * S, 0.025 * S, 0.024 * S, 0.02 * S, 0.012 * S],
        18, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }
    ), matShell));
    animGroup.add(centerRib);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flankPts = [
            evalShellPt(sgn * 26, 36, -0.005 * S),
            evalShellPt(sgn * 34, 62, 0.003 * S),
            evalShellPt(sgn * 146, 62, 0.003 * S),
            evalShellPt(sgn * 154, 34, -0.005 * S)
        ];
        animGroup.add(makeMesh(`crown_flank_rib_${side}`, makeTaperedTube(
            flankPts, [0.008 * S, 0.012 * S, 0.012 * S, 0.008 * S], 14, 6, { profile: 'd_trim', aspect: 0.65 }
        ), matShell));

        for (let vIdx = 0; vIdx < 2; vIdx++) {
            const az = sgn * (62 + vIdx * 34);
            const pt = evalShellPt(az, 54, -0.004 * S);
            const vent = makeMesh(`vent_louver_${side}_${vIdx + 1}`, makeRoundedBox(0.014 * S, 0.012 * S, 0.032 * S, 0.004 * S, 2, 2.3), matTrim);
            vent.position.set(pt[0], pt[1], pt[2]);
            vent.rotation.set(0.18 * (vIdx === 0 ? -1 : 1), sgn * 0.25, sgn * -0.42);
            animGroup.add(vent);
        }

        const refPts = [
            evalShellPt(sgn * 54, 16, 0.002 * S),
            evalShellPt(sgn * 76, 15, 0.003 * S),
            evalShellPt(sgn * 104, 15, 0.003 * S),
            evalShellPt(sgn * 126, 16, 0.002 * S)
        ];
        animGroup.add(makeMesh(`reflector_band_${side}`, makeTaperedTube(
            refPts, 0.008 * S, 12, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] }
        ), matReflector));

        const slotPt = evalShellPt(sgn * 90, 2, 0.002 * S);
        const accSlot = markNamedPart(makeMesh(`accessory_slot_${side}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.056 * S, 0.006 * S, 2, 2.3), matTrim));
        accSlot.position.set(slotPt[0], slotPt[1], slotPt[2]);
        animGroup.add(accSlot);
    }

    const rearRefPts = [
        evalShellPt(150, 14, 0.002 * S),
        evalShellPt(180, 14, 0.004 * S),
        evalShellPt(-150, 14, 0.002 * S)
    ];
    animGroup.add(makeMesh('reflector_rear_strip', makeTaperedTube(
        rearRefPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] }
    ), matReflector));

    const badgeGroup = makeGroup('front_badge_group');
    const badgePt = evalShellPt(0, 44, 0.003 * S);
    badgeGroup.position.set(badgePt[0], badgePt[1], badgePt[2]);
    badgeGroup.rotation.set(-0.62, 0, 0);
    animGroup.add(badgeGroup);
    const badgePlate = markNamedPart(makeMesh('front_badge_plate', makeRoundedBox(0.074 * S, 0.056 * S, 0.014 * S, 0.007 * S, 2, 2.4), matTrim));
    badgeGroup.add(badgePlate);
    mountSurfaceDecal('safety_badge_decal', badgePlate, matBadgeDecal, [0.062 * S, 0.046 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: badgeGroup
    });

    const napePts = [
        evalShellPt(118, -6, -0.012 * S),
        evalShellPt(148, -14, -0.006 * S),
        evalShellPt(180, -17, -0.002 * S),
        evalShellPt(-148, -14, -0.006 * S),
        evalShellPt(-118, -6, -0.012 * S)
    ];
    animGroup.add(markNamedPart(makeMesh('nape_cradle_strap', makeTaperedTube(
        napePts, 0.014 * S, 16, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }
    ), matTrim)));

    const ratchetPt = evalShellPt(180, -17, 0.004 * S);
    const ratchetHousing = makeMesh('ratchet_dial_housing', makeRoundedBox(0.054 * S, 0.046 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim);
    ratchetHousing.position.set(ratchetPt[0], ratchetPt[1], ratchetPt[2]);
    ratchetHousing.rotation.set(0.24, 0, 0);
    animGroup.add(ratchetHousing);

    const ratchetKnobGeo = makeBeveledExtrude(makeCogPoints(12, L.rRatchet, L.rRatchet * 0.82, 0.5), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const ratchetKnob = markNamedPart(makeMesh('ratchet_dial_knob', ratchetKnobGeo, matMetal));
    ratchetKnob.position.set(ratchetPt[0], ratchetPt[1] - 0.002 * S, ratchetPt[2] - 0.015 * S);
    ratchetKnob.rotation.set(0.24, 0, 0);
    animGroup.add(ratchetKnob);

    const sweatPts = [
        evalShellPt(54, 4, -0.022 * S),
        evalShellPt(24, 5, -0.02 * S),
        evalShellPt(0, 5, -0.018 * S),
        evalShellPt(-24, 5, -0.02 * S),
        evalShellPt(-54, 4, -0.022 * S)
    ];
    animGroup.add(makeMesh('sweatband_brow_pad', makeTaperedTube(
        sweatPts, 0.013 * S, 12, 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] }
    ), matCushion));

    for (const [tag, az] of [['fl', 50], ['fr', -50], ['rl', 130], ['rr', -130]]) {
        const cp = evalShellPt(az, 0, -0.014 * S);
        const clip = makeMesh(`suspension_clip_${tag}`, makeRoundedBox(0.016 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.3), matTrim);
        clip.position.set(cp[0], cp[1], cp[2]);
        animGroup.add(clip);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * (75 * Math.PI / 180), 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'riot_shield',
        visorThick: 0.008 * S,
        domeBulge: 0.022 * S,
        visorBotElevDeg: -38,
        pivotOrigin: [0, L.visorPivotRelY, L.visorPivotRelZ]
    });
    const visorMesh = markNamedPart(makeMesh('visor_shield_glass', visorGeo, matVisor, false));
    visorOffset.add(visorMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trunnionGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rTrunnion, -0.012 * S], [L.rTrunnion, 0.008 * S],
            [L.rTrunnion * 0.72, 0.013 * S], [0, 0.013 * S]
        ], 14);
        const trunnion = makeMesh(`visor_trunnion_${side}`, trunnionGeo, matMetal);
        trunnion.rotation.z = sgn * -Math.PI * 0.5;
        trunnion.position.set(sgn * (L.templeX + 0.004 * S), 0, 0);
        visorOffset.add(trunnion);

        const armPts = [
            [sgn * (L.templeX + 0.004 * S), 0, 0],
            [sgn * (L.templeX + 0.008 * S), -0.006 * S, 0.068 * S],
            [sgn * (L.templeX - 0.016 * S), -0.012 * S, 0.132 * S]
        ];
        visorOffset.add(makeMesh(`visor_arm_${side}`, makeTaperedTube(
            armPts, [0.011 * S, 0.01 * S, 0.008 * S], 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }
        ), matTrim));
    }

    const browTrimPts = [
        [L.templeX * 0.76, 0.036 * S, 0.142 * S],
        [L.templeX * 0.4, 0.048 * S, 0.212 * S],
        [0, 0.052 * S, 0.236 * S],
        [-L.templeX * 0.4, 0.048 * S, 0.212 * S],
        [-L.templeX * 0.76, 0.036 * S, 0.142 * S]
    ];
    visorOffset.add(makeMesh('visor_brow_gasket', makeTaperedTube(
        browTrimPts, 0.008 * S, 14, 6, { profile: 'round' }
    ), matTrim));

    if (hasHeadlamp) {
        const lampHost = makeGroup('headlamp_assembly');
        const lampPt = evalShellPt(0, 18, 0.012 * S);
        lampHost.position.set(lampPt[0], lampPt[1], lampPt[2]);
        lampHost.rotation.set(0.08, 0, 0);
        animGroup.add(lampHost);

        const lampClip = makeMesh('headlamp_mount_clip', makeRoundedBox(0.056 * S, 0.044 * S, 0.032 * S, 0.008 * S, 2, 2.3), matTrim);
        lampClip.position.set(0, -0.004 * S, -0.012 * S);
        const lampBody = markNamedPart(makeMesh('headlamp_housing', makeRoundedBox(0.064 * S, 0.048 * S, 0.046 * S, 0.012 * S, 2, 2.4), matTrim));
        lampBody.position.set(0, 0.004 * S, 0.008 * S);

        const bezelGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rHeadlamp, -0.012 * S], [L.rHeadlamp * 1.06, 0.006 * S],
            [L.rHeadlamp * 0.86, 0.012 * S], [0, 0.012 * S]
        ], 16);
        const lampBezel = makeMesh('headlamp_bezel', bezelGeo, matMetal);
        lampBezel.rotation.x = Math.PI * 0.5;
        lampBezel.position.set(0, 0.004 * S, 0.028 * S);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampHost, [0, 0.004 * S, 0.036 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const lensGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rHeadlamp * 0.78, -0.004 * S], [L.rHeadlamp * 0.72, 0.005 * S], [0, 0.007 * S]
        ], 14);
        const lampLens = markNamedPart(makeMesh('headlamp_lens', lensGeo, matLed, false));
        lampLens.rotation.x = Math.PI * 0.5;
        corePivot.add(lampLens);

        const powerBtn = makeMesh('headlamp_power_btn', makeRoundedBox(0.016 * S, 0.01 * S, 0.018 * S, 0.003 * S, 2, 2.3), matReflector);
        powerBtn.position.set(-0.018 * S, 0.029 * S, 0.008 * S);
        lampHost.add(lampClip, lampBody, lampBezel, powerBtn);

        const cablePts = [
            evalShellPt(-16, 16, 0.006 * S),
            evalShellPt(-54, 10, 0.006 * S),
            evalShellPt(-105, 8, 0.006 * S),
            evalShellPt(-152, 8, 0.006 * S),
            evalShellPt(180, 6, 0.008 * S)
        ];
        animGroup.add(makeMesh('headlamp_power_cable', makeTaperedTube(cablePts, 0.0055 * S, 14, 6), matTrim));

        const battPt = evalShellPt(180, 4, 0.012 * S);
        const battPack = markNamedPart(makeMesh('headlamp_battery_pack', makeRoundedBox(0.072 * S, 0.046 * S, 0.03 * S, 0.009 * S, 2, 2.4), matTrim));
        battPack.position.set(battPt[0], battPt[1], battPt[2]);
        battPack.rotation.set(0.14, 0, 0);
        animGroup.add(battPack);

        addSocket('vfx_lamp_beam', corePivot, [0, 0, 0.012 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    if (hasEarMuffs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const slotPt = evalShellPt(sgn * 90, 0, 0.006 * S);
            const muffPivot = markNamedPart(mountPivotAtLocal(`earmuff_${side}_pivot`, animGroup, [slotPt[0], slotPt[1], slotPt[2]], {
                role: 'ear_protection', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-5, 40] } : { z: [-40, 5] }
            }));

            const wirePtsF = [
                [0, 0, 0.014 * S],
                [sgn * 0.024 * S, -0.048 * S, 0.014 * S],
                [sgn * 0.012 * S, -0.104 * S, 0.012 * S]
            ];
            const wirePtsB = [
                [0, 0, -0.014 * S],
                [sgn * 0.024 * S, -0.048 * S, -0.014 * S],
                [sgn * 0.012 * S, -0.104 * S, -0.012 * S]
            ];
            muffPivot.add(
                makeMesh(`earmuff_wire_f_${side}`, makeTaperedTube(wirePtsF, 0.004 * S, 8, 6), matMetal),
                makeMesh(`earmuff_wire_b_${side}`, makeTaperedTube(wirePtsB, 0.004 * S, 8, 6), matMetal)
            );

            const cup = markNamedPart(makeMesh(`earmuff_cup_${side}`, makeRoundedBox(0.046 * S, 0.112 * S, 0.088 * S, 0.018 * S, 2, 2.5), matMuffCup));
            cup.position.set(sgn * 0.008 * S, -0.116 * S, 0);
            const cupBadge = makeMesh(`earmuff_cap_${side}`, makeRoundedBox(0.012 * S, 0.068 * S, 0.052 * S, 0.005 * S, 2, 2.3), matTrim);
            cupBadge.position.set(sgn * 0.028 * S, -0.116 * S, 0);
            const pad = makeMesh(`earmuff_pad_${side}`, makeRoundedBox(0.024 * S, 0.118 * S, 0.094 * S, 0.012 * S, 2, 2.5), matCushion);
            pad.position.set(sgn * -0.014 * S, -0.116 * S, 0);
            muffPivot.add(cup, cupBadge, pad);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'helmet', hairOcclusion: 'flatten_crown' });

    addCollider({
        name: 'col_hat_shell', type: 'box', parentNode: animGroup,
        center: [0, 0.015 * S, 0.018 * S],
        halfExtents: [L.templeX + 0.02 * S, 0.115 * S, L.templeX + 0.05 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_visor_shield', type: 'box', parentNode: visorOffset,
        center: [0, -0.05 * S, 0.16 * S],
        halfExtents: [L.templeX * 0.92, 0.085 * S, 0.08 * S],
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