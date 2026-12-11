// Asset: astronaut_helmet_gold_visor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: EVA Astronaut Helmet with articulated gold sun-visor (hinge_mechanism, hide_hair),
// machined neck disconnect ring, recessed rear O2 purge manifold, optional EVA headlamps & comms whip.

export const meta = {
    id: 'astronaut_helmet_gold_visor',
    name: 'Astronaut Helmet Gold Visor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor', 'eva_pressurized'],
    sceneTags: ['helmet', 'astronaut', 'space', 'eva', 'scifi', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'orbital_orange', 'stealth_titanium'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideLights: { type: 'boolean', group: 'structure', default: true },
        hasCommsAntenna: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo EVA Gold',
            values: { colorway: 'apollo_white', fitClearance: 1.0, openAmount: 0.0, hasSideLights: true, hasCommsAntenna: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Cabin Helm',
            values: { colorway: 'apollo_white', fitClearance: 0.92, openAmount: 0.0, hasSideLights: false, hasCommsAntenna: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital EVA',
            values: { colorway: 'orbital_orange', fitClearance: 1.12, openAmount: 0.4, hasSideLights: true, hasCommsAntenna: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Spacewalk',
            values: { colorway: 'stealth_titanium', fitClearance: 1.04, openAmount: 0.8, hasSideLights: true, hasCommsAntenna: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Comms Recon Visor Up',
            values: { colorway: 'orbital_orange', fitClearance: 1.0, openAmount: 0.6, hasSideLights: false, hasCommsAntenna: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['eva_life_support_backpack', 'orbital_astronaut_suit', 'lunar_rover_buggy', 'space_tether_tool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'orbital_orange', 'stealth_titanium'], 'apollo_white');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.12, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideLights = options.hasSideLights !== undefined ? Boolean(options.hasSideLights) : true;
    const hasCommsAntenna = options.hasCommsAntenna !== undefined ? Boolean(options.hasCommsAntenna) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSideLights, hasCommsAntenna, nightMode, scale: S });

    const PALETTES = {
        apollo_white: {
            shell: '#F2F4F8', trim: '#343B44', metal: '#B8C4D0',
            gold: '#E6B33E', accent: '#C93B4B', liner: '#272D36', emissive: '#00E5FF'
        },
        orbital_orange: {
            shell: '#E0622C', trim: '#2E343D', metal: '#C2CDD8',
            gold: '#F0BC42', accent: '#FFF6E5', liner: '#252B33', emissive: '#FF9E2C'
        },
        stealth_titanium: {
            shell: '#4A525E', trim: '#232830', metal: '#98A4B2',
            gold: '#D8A236', accent: '#00E5FF', liner: '#1F242B', emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_white;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH, fitClearance, buildWidth: roleProfile.hostBuildWidth, hairVolume: 1.0
    });

    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        shellExpand: 1.15 * fitClearance,
        wallThick: 0.022 * S,
        rShellOuter: Math.max(0.245 * S * fitClearance, (clr.innerRx || 0.21 * S) + 0.032 * S),
        rNeckInner: Math.max(0.145 * S * fitClearance, (clr.innerRx || 0.20 * S) * 0.76),
        rNeckOuter: Math.max(0.192 * S * fitClearance, (clr.innerRx || 0.20 * S) * 0.95),
        neckRingY: -headH * 0.91,
        visorPivotY: -headH * 0.48 + 0.022 * S,
        visorPivotZ: -0.012 * S,
        visorOpenRad: (82 * Math.PI / 180) * openAmount,
        rTrunnion: 0.032 * S,
        trunnionX: Math.max(0.238 * S * fitClearance, (clr.innerRx || 0.21 * S) + 0.028 * S),
        crownTopY: -headH * 0.48 + headH * 0.54 * 1.16 * fitClearance,
        rearPackZ: -Math.max(0.232 * S * fitClearance, (clr.innerRz || 0.21 * S) + 0.024 * S),
        hasSideLights,
        hasCommsAntenna
    });

    const matShell = makeMat('mat_eva_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.08,
        clearcoat: 0.45, clearcoatRoughness: 0.18,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_eva_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.06,
        microTexture: true, microKind: 'rubber', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_eva_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_eva_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGoldVisor = makeMat('mat_eva_gold_visor', 'metal_hardware', {
        color: pal.gold, roughness: 0.12, metalness: 0.58, hdrMetalness: 0.94,
        clearcoat: 0.90, clearcoatRoughness: 0.06, aoAxis: 'uniform'
    });
    const matAccent = makeMat('mat_eva_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.26
    });
    const matGlassInner = makeMat('mat_eva_glass_inner', 'glass_clear', {
        color: '#9EE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false
    });
    const matEmissive = makeMat('mat_eva_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.12, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const decalForehead = makeCanvasDecal('decal_eva_mission', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.14);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w * 0.08, h * 0.38, w * 0.84, h * 0.08);
        ctx.fillStyle = '#232830';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EVA-07', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

    const decalRear = makeCanvasDecal('decal_eva_purge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('O2 PURGE', w * 0.5, h * 0.54, w * 0.82);
        ctx.fillStyle = '#98A4B2';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('4.3 PSI', w * 0.5, h * 0.80, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        if (matByName.mat_eva_shell) matByName.mat_eva_shell.color.set(p.shell);
        if (matByName.mat_eva_trim) matByName.mat_eva_trim.color.set(p.trim);
        if (matByName.mat_eva_metal) matByName.mat_eva_metal.color.set(p.metal);
        if (matByName.mat_eva_gold_visor) matByName.mat_eva_gold_visor.color.set(p.gold);
        if (matByName.mat_eva_accent) matByName.mat_eva_accent.color.set(p.accent);
        if (matByName.mat_eva_liner) matByName.mat_eva_liner.color.set(p.liner);
        if (matByName.mat_eva_emissive) {
            matByName.mat_eva_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_eva_emissive, p.emissive, 0.28);
            setNightEmissive(matByName.mat_eva_emissive, p.emissive, 1.5);
        }
    });

    // ---- 1. Primary EVA Pressure Shell & Inner Bubble Visor ----
    const helmCfg = {
        style: 'eva_helmet',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.02,
        sideExpand: L.shellExpand * 1.01,
        backExpand: L.shellExpand * 1.03,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 62,
        faceTopElevDeg: 38,
        faceBotElevDeg: -34,
        aperturePower: 2.35,
        chinGuard: true,
        rimBevel: 0.006 * S
    };

    const shellMesh = markNamedPart(makeMesh('eva_helmet_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(shellMesh);

    const innerVisor = markNamedPart(makeMesh('eva_inner_bubble_visor', makeHelmetVisor(L.headH, {
        ...helmCfg, visorStyle: 'eva_dome', visorThick: 0.008 * S, seatInset: 0.010 * S, domeBulge: 0.014 * S
    }), matGlassInner, false));
    innerVisor.position.set(0, L.headCenterY, 0);
    animGroup.add(innerVisor);

    // Inner quilted liner collar inside lower rim
    const linerGeo = makeLatheProfile([
        [L.rNeckInner * 0.98, 0],
        [L.rNeckOuter * 0.94, 0],
        [L.rNeckOuter * 0.98, 0.032 * S],
        [L.rNeckInner * 1.02, 0.044 * S],
        [L.rNeckInner * 0.96, 0.018 * S],
        [L.rNeckInner * 0.98, 0]
    ], 24);
    const linerRing = markNamedPart(makeMesh('eva_inner_liner_ring', linerGeo, matLiner));
    linerRing.position.set(0, L.neckRingY + 0.022 * S, 0);
    animGroup.add(linerRing);

    // ---- 2. Machined Neck Disconnect Ring & Safety Latches ----
    const neckRingGeo = makeLatheProfile([
        [L.rNeckInner, 0],
        [L.rNeckOuter, 0],
        [L.rNeckOuter + 0.008 * S, 0.012 * S],
        [L.rNeckOuter + 0.008 * S, 0.034 * S],
        [L.rNeckOuter - 0.004 * S, 0.042 * S],
        [L.rNeckInner, 0.042 * S],
        [L.rNeckInner, 0]
    ], 28);
    const neckRing = markNamedPart(makeMesh('eva_neck_disconnect_ring', neckRingGeo, matMetal));
    neckRing.position.set(0, L.neckRingY, 0);
    animGroup.add(neckRing);

    const gasketGeo = makeLatheProfile([
        [L.rNeckInner + 0.008 * S, 0],
        [L.rNeckOuter + 0.012 * S, 0],
        [L.rNeckOuter + 0.012 * S, 0.012 * S],
        [L.rNeckInner + 0.008 * S, 0.012 * S],
        [L.rNeckInner + 0.008 * S, 0]
    ], 28);
    const neckGasket = makeMesh('eva_neck_seal_gasket', gasketGeo, matTrim);
    neckGasket.position.set(0, L.neckRingY - 0.010 * S, 0);
    animGroup.add(neckGasket);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const latch = makeMesh(`eva_neck_latch_${side}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.048 * S, 0.007 * S, 2, 2.4), matTrim);
        latch.position.set(sgn * (L.rNeckOuter + 0.006 * S), L.neckRingY + 0.020 * S, 0.018 * S);
        const latchPin = makeMesh(`eva_neck_latch_pin_${side}`, makeRoundedBox(0.016 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.4), matAccent);
        latchPin.position.set(sgn * (L.rNeckOuter + 0.014 * S), L.neckRingY + 0.020 * S, 0.022 * S);
        animGroup.add(latch, latchPin);
    }

    const frontRelease = makeMesh('eva_neck_latch_front', makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4), matAccent);
    frontRelease.position.set(0, L.neckRingY + 0.018 * S, L.rNeckOuter + 0.008 * S);
    animGroup.add(frontRelease);

    // Recessed chin anti-fog intake vent
    const chinVent = makeMesh('eva_chin_vent_grille', makeRecessedPanel(0.072 * S, 0.034 * S, 0.022 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matTrim);
    chinVent.position.set(0, L.neckRingY + 0.078 * S, L.rShellOuter * 0.90);
    chinVent.rotation.x = 0.24;
    animGroup.add(chinVent);

    // ---- 3. Articulated Gold EVA Sun Visor (`visor_pivot` + Temple Trunnions) ----
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-82, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOpenOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', [-L.visorOpenRad, 0, 0]);

    const goldVisorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'eva_dome',
        visorThick: 0.011 * S,
        seatInset: -0.007 * S,
        domeBulge: 0.028 * S,
        rimOverlapDeg: 3.5,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const goldVisorMesh = markNamedPart(makeMesh('eva_gold_sun_visor', goldVisorGeo, matGoldVisor));
    visorOpenOffset.add(goldVisorMesh);

    // Protective brow rim bar & gloved grip tab moving with the gold visor
    const browPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = (-0.95 + (i / 10) * 1.90);
        const rArch = L.rShellOuter * 1.045;
        browPts.push([Math.sin(ang) * rArch * 0.86, 0.132 * S * fitClearance - Math.abs(ang) * 0.028 * S, Math.cos(ang) * rArch * 0.84 - L.visorPivotZ]);
    }
    const browGuard = markNamedPart(makeMesh('visor_brow_guard', makeTaperedTube(browPts, 0.011 * S, 14, 8, { profile: 'd_trim', aspect: 1.25 }), matTrim));
    visorOpenOffset.add(browGuard);

    const handleTab = makeMesh('visor_handle_tab', makeRoundedBox(0.036 * S, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.4), matAccent);
    handleTab.position.set(-0.145 * S * fitClearance, -0.088 * S * fitClearance, L.rShellOuter * 0.84);
    handleTab.rotation.y = -0.58;
    visorOpenOffset.add(handleTab);

    // Temple trunnion hubs (static on animGroup) + side visor hinge arms (inside visorOpenOffset)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hubGeo = makeLatheProfile([
            [0, 0], [L.rTrunnion, 0], [L.rTrunnion, 0.018 * S],
            [L.rTrunnion * 0.84, 0.028 * S], [0, 0.028 * S]
        ], 16);
        const hub = markNamedPart(makeMesh(`trunnion_hub_${side}`, hubGeo, matMetal));
        hub.rotation.z = sgn === 1 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hub.position.set(sgn * (L.trunnionX - 0.014 * S), L.visorPivotY, L.visorPivotZ);
        animGroup.add(hub);

        const cap = makeMesh(`trunnion_cap_${side}`, makeRoundedBox(0.014 * S, 0.026 * S, 0.006 * S, 2, 2.4), matAccent);
        cap.position.set(sgn * (L.trunnionX + 0.012 * S), L.visorPivotY, L.visorPivotZ);
        animGroup.add(cap);

        const armPts = [
            [sgn * (L.trunnionX + 0.006 * S), 0, 0],
            [sgn * (L.trunnionX + 0.004 * S), 0.008 * S, 0.055 * S],
            [sgn * (L.rShellOuter * 0.92), 0.002 * S, 0.115 * S]
        ];
        const visorArm = makeMesh(`visor_arm_${side}`, makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.009 * S], 10, 8, { profile: 'strap', aspect: 0.55 }), matTrim);
        visorOpenOffset.add(visorArm);
    }

    // ---- 4. Top-Down Crown Spine, Rear O2 Purge Manifold & Strobe Beacon ----
    const crownPts = [
        [0, L.crownTopY - 0.028 * S, 0.115 * S * fitClearance],
        [0, L.crownTopY + 0.002 * S, 0.010 * S],
        [0, L.crownTopY - 0.014 * S, -0.105 * S * fitClearance],
        [0, L.headCenterY + 0.090 * S, L.rearPackZ + 0.020 * S]
    ];
    const crownRidge = markNamedPart(makeMesh('eva_crown_ridge', makeTaperedTube(crownPts, [0.018 * S, 0.024 * S, 0.022 * S, 0.016 * S], 14, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] }), matTrim));
    animGroup.add(crownRidge);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vent = makeMesh(`eva_crown_vent_${side}`, makeRoundedBox(0.036 * S, 0.016 * S, 0.088 * S, 0.006 * S, 2, 2.4), matMetal);
        vent.position.set(sgn * 0.072 * S * fitClearance, L.crownTopY - 0.024 * S, -0.055 * S * fitClearance);
        vent.rotation.set(-0.28, sgn * 0.12, -sgn * 0.34);
        animGroup.add(vent);
    }

    const rearPack = markNamedPart(makeMesh('eva_rear_pack_housing', makeRecessedPanel(0.148 * S, 0.128 * S, 0.056 * S, 0.014 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' }), matTrim));
    rearPack.position.set(0, L.headCenterY - 0.018 * S, L.rearPackZ - 0.006 * S);
    animGroup.add(rearPack);

    const purgeValveGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const purgeValve = makeMesh('eva_rear_purge_valve', purgeValveGeo, matMetal);
    purgeValve.rotation.x = -Math.PI * 0.5;
    purgeValve.position.set(-0.042 * S, L.headCenterY - 0.042 * S, L.rearPackZ - 0.024 * S);
    animGroup.add(purgeValve);

    const rearBeaconHousing = makeMesh('eva_rear_beacon_frame', makeRoundedBox(0.068 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4), matMetal);
    rearBeaconHousing.position.set(0, L.headCenterY + 0.072 * S, L.rearPackZ + 0.004 * S);
    const rearBeaconGlow = makeMesh('eva_rear_status_beacon', makeRoundedBox(0.050 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2), matEmissive, false);
    rearBeaconGlow.position.set(0, L.headCenterY + 0.072 * S, L.rearPackZ - 0.008 * S);
    animGroup.add(rearBeaconHousing, rearBeaconGlow);

    // Forehead badge plate + decals
    const foreheadPlate = makeMesh('eva_forehead_badge_plate', makeRoundedBox(0.096 * S, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4), matShell);
    foreheadPlate.position.set(0, L.crownTopY - 0.044 * S, L.rShellOuter * 0.72);
    foreheadPlate.rotation.x = -0.68;
    animGroup.add(foreheadPlate);

    mountSurfaceDecal('eva_forehead_decal', foreheadPlate, decalForehead, [0.082 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });
    mountSurfaceDecal('eva_rear_caution_decal', rearPack, decalRear, [0.098 * S, 0.048 * S], {
        face: '-z', offsetUV: [0, 0.018 * S], surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.014 * S
    });

    // Chunky shell rivets
    const rivetCoords = [
        [0.14 * S * fitClearance, L.crownTopY - 0.065 * S, 0.095 * S * fitClearance],
        [-0.14 * S * fitClearance, L.crownTopY - 0.065 * S, 0.095 * S * fitClearance],
        [0.14 * S * fitClearance, L.crownTopY - 0.065 * S, -0.105 * S * fitClearance],
        [-0.14 * S * fitClearance, L.crownTopY - 0.065 * S, -0.105 * S * fitClearance]
    ];
    for (const [idx, [rx, ry, rz]] of rivetCoords.entries()) {
        const rivet = makeMesh(`eva_shell_rivet_${idx + 1}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal);
        rivet.position.set(rx, ry, rz);
        animGroup.add(rivet);
    }

    // ---- 5. Structure Knob 1: Twin EVA Helmet Work Headlamps (`hasSideLights`) ----
    if (L.hasSideLights) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rail = markNamedPart(makeMesh(`eva_light_rail_${side}`, makeRoundedBox(0.026 * S, 0.024 * S, 0.096 * S, 0.006 * S, 2, 2.4), matTrim));
            rail.position.set(sgn * (L.trunnionX - 0.012 * S), L.visorPivotY + 0.068 * S, -0.008 * S);
            rail.rotation.z = -sgn * 0.22;

            const pod = markNamedPart(makeMesh(`eva_headlamp_pod_${side}`, makeRoundedBox(0.042 * S, 0.040 * S, 0.064 * S, 0.012 * S, 2, 2.5), matMetal));
            pod.position.set(sgn * (L.trunnionX + 0.010 * S), L.visorPivotY + 0.072 * S, 0.024 * S);

            const lens = makeMesh(`eva_headlamp_lens_${side}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.012 * S, 0.006 * S, 2, 2.2), matEmissive, false);
            lens.position.set(sgn * (L.trunnionX + 0.010 * S), L.visorPivotY + 0.072 * S, 0.056 * S);

            animGroup.add(rail, pod, lens);
        }
    }

    // ---- 6. Structure Knob 2: Asymmetric Comms Whip & Umbilical Loop (`hasCommsAntenna`) ----
    if (L.hasCommsAntenna) {
        const commsPod = markNamedPart(makeMesh('eva_comms_module_r', makeRoundedBox(0.042 * S, 0.082 * S, 0.062 * S, 0.010 * S, 2, 2.5), matTrim));
        commsPod.position.set(-(L.trunnionX - 0.018 * S), L.visorPivotY - 0.006 * S, -0.096 * S);
        commsPod.rotation.y = -0.36;

        const whipBase = makeMesh('eva_comms_whip_base', makeRoundedBox(0.022 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
        whipBase.position.set(-(L.trunnionX - 0.006 * S), L.visorPivotY + 0.042 * S, -0.104 * S);

        const whipPts = [
            [-(L.trunnionX - 0.006 * S), L.visorPivotY + 0.048 * S, -0.104 * S],
            [-(L.trunnionX + 0.012 * S), L.crownTopY + 0.025 * S, -0.128 * S],
            [-(L.trunnionX + 0.024 * S), L.crownTopY + 0.135 * S, -0.162 * S]
        ];
        const whipRod = markNamedPart(makeMesh('eva_comms_whip_rod', makeTaperedTube(whipPts, [0.007 * S, 0.0045 * S, 0.003 * S], 10, 6), matMetal));
        const whipTip = makeMesh('eva_comms_whip_tip', makeRoundedBox(0.014 * S, 0.014 * S, 0.006 * S, 2, 2.2), matEmissive, false);
        whipTip.position.set(-(L.trunnionX + 0.024 * S), L.crownTopY + 0.138 * S, -0.162 * S);

        // Asymmetric left-rear umbilical O2 flex loop
        const hosePts = [
            [0.052 * S, L.headCenterY - 0.042 * S, L.rearPackZ - 0.010 * S],
            [0.132 * S * fitClearance, L.headCenterY - 0.096 * S, L.rearPackZ + 0.022 * S],
            [L.rNeckOuter * 0.86, L.neckRingY + 0.024 * S, -0.078 * S]
        ];
        const commsHose = makeMesh('eva_comms_hose_l', makeTaperedTube(hosePts, 0.012 * S, 12, 8), matTrim);

        animGroup.add(commsPod, whipBase, whipRod, whipTip, commsHose);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('top_stack', animGroup, [0, L.crownTopY + 0.012 * S, 0.010 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_helmet_shell',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY, -0.008 * S],
        radius: L.rShellOuter * 1.04,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helmet_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.015 * S, L.rShellOuter * 0.84],
        halfExtents: [L.rShellOuter * 0.72, L.headH * 0.24, 0.055 * S],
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