// Asset: firefighter_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Traditional ribbed firefighter rescue helmet with articulated flip-up polycarbonate visor,
// front leather Maltese Cross shield, thermal Nomex neck shroud, and side tactical rescue torch.

export const meta = {
    id: 'firefighter_helmet',
    name: 'Firefighter Helmet',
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
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_visor', 'emergency_lamp'],
    sceneTags: ['helmet', 'firefighter', 'rescue', 'wearable', 'emergency', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'chief_white', 'hazard_yellow', 'tactical_black'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        hasNeckShroud: { type: 'boolean', group: 'structure', default: true },
        hasSideTorch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Engine 01 Rescue', values: { colorway: 'rescue_red', fitClearance: 1.0, hasNeckShroud: true, hasSideTorch: true, openAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hazard', values: { colorway: 'hazard_yellow', fitClearance: 0.92, hasNeckShroud: false, hasSideTorch: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Battalion Chief', values: { colorway: 'chief_white', fitClearance: 1.08, hasNeckShroud: true, hasSideTorch: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Response', values: { colorway: 'rescue_red', fitClearance: 1.04, hasNeckShroud: true, hasSideTorch: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Visor Up', values: { colorway: 'tactical_black', fitClearance: 1.0, hasNeckShroud: false, hasSideTorch: true, openAmount: 0.85, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['fire_axe', 'oxygen_scba_pack', 'firefighter_turnout_boots', 'rescue_flashlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_red', 'chief_white', 'hazard_yellow', 'tactical_black'], 'rescue_red');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.12, 1.0);
    const hasNeckShroud = options.hasNeckShroud !== undefined ? Boolean(options.hasNeckShroud) : true;
    const hasSideTorch = options.hasSideTorch !== undefined ? Boolean(options.hasSideTorch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasNeckShroud, hasSideTorch, openAmount, nightMode, scale: S });

    const PALETTES = {
        rescue_red: { shell: '#C93B4B', leather: '#2E2623', shroud: '#3A414A', brass: '#D4A24C', hiVis: '#D8F038', badgeBg: '#8B1E28', badgeTxt: 'ENGINE 01' },
        chief_white: { shell: '#EEF3F7', leather: '#5A3A22', shroud: '#2E333B', brass: '#E2B44F', hiVis: '#FF9E2C', badgeBg: '#B52B36', badgeTxt: 'CHIEF 01' },
        hazard_yellow: { shell: '#E6B422', leather: '#2B2D33', shroud: '#363C44', brass: '#C89B42', hiVis: '#E4FF45', badgeBg: '#232830', badgeTxt: 'RESCUE 04' },
        tactical_black: { shell: '#2E333B', leather: '#3D281C', shroud: '#262A30', brass: '#D4A24C', hiVis: '#00E5FF', badgeBg: '#1C222B', badgeTxt: 'SQUAD 07' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_red;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth, hairVolume: 1.0 });

    const headH = 0.42 * S;
    const shellExpand = 1.10 * fitClearance;
    const crownExpand = 1.14 * fitClearance;
    const sideExpand = 1.12 * fitClearance;
    const backExpand = 1.15 * fitClearance;
    const wallThick = 0.016 * S;
    const shellCenterY = -headH * 0.48;
    const rHelmSide = Math.max(0.195 * S * sideExpand, (clr.innerRx || 0.21) * S) + wallThick;
    const rHelmBack = Math.max(0.195 * S * backExpand, (clr.innerRz || 0.21) * S) + wallThick;

    const L = strictLayout({
        S,
        headH,
        shellExpand,
        crownExpand,
        sideExpand,
        backExpand,
        wallThick,
        shellCenterY,
        rHelmSide,
        rHelmBack,
        brimW: 0.052 * S,
        napeFlare: 0.068 * S,
        visorPivotY: shellCenterY + headH * 0.11,
        visorPivotZ: headH * 0.06,
        trunnionX: rHelmSide + 0.016 * S,
        shroudTopY: shellCenterY - headH * 0.13,
        shroudTopZ: -(rHelmBack - 0.008 * S),
        torchX: -(rHelmSide + 0.032 * S),
        torchY: shellCenterY + headH * 0.19,
        torchZ: 0.012 * S,
        rTorch: 0.022 * S,
        torchLen: 0.145 * S
    });

    const helmCfg = {
        style: 'hard_hat',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 62,
        faceTopElevDeg: 28,
        faceBotElevDeg: -38,
        brimWidth: L.brimW,
        crownRidge: 0.028 * S,
        browOverhang: 0.034 * S,
        napeFlare: L.napeFlare,
        rimBevel: 0.008 * S,
        segA: 36,
        segR: 18
    };

    const shellSurfacePt = (azDeg, elDeg, extraOff = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const sx = p[0] * L.sideExpand;
        const sy = p[1] * (elDeg >= 0 ? L.crownExpand : L.shellExpand);
        const sz = p[2] * (Math.abs(azDeg) > 90 ? L.backExpand : L.shellExpand);
        const len = Math.hypot(sx, sy, sz) || 1;
        const off = L.wallThick + extraOff;
        return [sx + (sx / len) * off, sy + (sy / len) * off + L.shellCenterY, sz + (sz / len) * off];
    };

    const matShell = makeMat('mat_helmet_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.32, metalness: 0.06, clearcoat: 0.62, clearcoatRoughness: 0.18,
        weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_leather_shield', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matTrim = makeMat('mat_rubber_trim', 'secondary_trim', {
        color: '#2B3038', roughness: 0.78, metalness: 0.05, microKind: 'rubber'
    });
    const matShroud = makeMat('mat_nomex_shroud', 'cloth_accent', {
        color: pal.shroud, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_dark_steel', 'metal_hardware', {
        color: '#3E4652', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matVisor = makeMat('mat_visor_polycarb', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40,
        depthWrite: false, side: THREE.FrontSide
    });
    const matReflector = makeMat('mat_hivis_reflector', 'emissive_core', {
        color: pal.hiVis, roughness: 0.36, metalness: 0.12,
        emissive: pal.hiVis, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pal.hiVis, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.hiVis, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matTorchLens = makeMat('mat_torch_lens', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.10,
        emissive: '#FFE8B8', emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.85
    });

    const matShieldDecal = makeCanvasDecal('mat_shield_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.quadraticCurveTo(w * 0.86, h * 0.12, w * 0.86, h * 0.44);
        ctx.quadraticCurveTo(w * 0.84, h * 0.78, w * 0.5, h * 0.92);
        ctx.quadraticCurveTo(w * 0.16, h * 0.78, w * 0.14, h * 0.44);
        ctx.quadraticCurveTo(w * 0.14, h * 0.12, w * 0.5, h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(w * 0.5, h * 0.52);
            ctx.rotate(i * Math.PI * 0.5);
            ctx.fillStyle = pal.brass;
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.07);
            ctx.lineTo(w * 0.08, -w * 0.21);
            ctx.lineTo(0, -w * 0.17);
            ctx.lineTo(-w * 0.08, -w * 0.21);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badgeTxt, w * 0.5, h * 0.24, w * 0.62);
        ctx.fillStyle = '#2B2D33';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('FD', w * 0.5, h * 0.53, w * 0.28);
    }, { size: 512, roughness: 0.58, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
        if (matByName.mat_helmet_shell) matByName.mat_helmet_shell.color.set(p.shell);
        if (matByName.mat_leather_shield) matByName.mat_leather_shield.color.set(p.leather);
        if (matByName.mat_nomex_shroud) matByName.mat_nomex_shroud.color.set(p.shroud);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_hivis_reflector) {
            matByName.mat_hivis_reflector.color.set(p.hiVis);
            setDayEmissive(matByName.mat_hivis_reflector, p.hiVis, 0.14);
            setNightEmissive(matByName.mat_hivis_reflector, p.hiVis, 1.35);
        }
        if (matByName.mat_torch_lens) {
            setDayEmissive(matByName.mat_torch_lens, '#FFE8B8', 0.25);
            setNightEmissive(matByName.mat_torch_lens, '#FFF4D2', 1.85);
        }
    });

    // ---- Primary: Watertight Double-Walled Firefighter Helmet Shell + Dorsal Comb + Rear Beaver-Tail ----
    const helmetShell = markNamedPart(makeMesh('helmet_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    helmetShell.position.set(0, L.shellCenterY, 0);
    animGroup.add(helmetShell);

    const combPts = [
        [-0.22 * S * fitClearance, -0.02 * S],
        [-0.17 * S * fitClearance, 0.036 * S],
        [-0.04 * S * fitClearance, 0.056 * S],
        [0.11 * S * fitClearance, 0.050 * S],
        [0.18 * S * fitClearance, 0.026 * S],
        [0.20 * S * fitClearance, -0.02 * S]
    ];
    const dorsalComb = markNamedPart(makeMesh('helmet_dorsal_comb', makeBeveledExtrude(combPts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), matShell));
    dorsalComb.position.set(0, L.shellCenterY + L.headH * 0.52 * L.crownExpand, -0.005 * S);
    animGroup.add(dorsalComb);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ribPts = [
            shellSurfacePt(sgn * 142, 42, -0.006 * S),
            shellSurfacePt(sgn * 115, 64, 0.002 * S),
            shellSurfacePt(sgn * 65, 68, 0.002 * S),
            shellSurfacePt(sgn * 34, 48, -0.006 * S)
        ];
        const sideRib = makeMesh(`crown_side_rib_${tag}`, makeTaperedTube(ribPts, [0.008 * S, 0.012 * S, 0.012 * S, 0.008 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matShell);
        animGroup.add(sideRib);
    }

    // Chunky rear beaver-tail protective rim edging wrapping the lower perimeter
    const brimLoopPts = [];
    const brimSegs = 24;
    for (let i = 0; i <= brimSegs; i++) {
        const a = (i / brimSegs) * Math.PI * 2;
        const azDeg = (a * 180) / Math.PI;
        const backWeight = Math.max(0, -Math.cos(a));
        const frontWeight = Math.max(0, Math.cos(a));
        const radX = (L.rHelmSide + L.brimW * 0.72) * Math.sin(a);
        const radZ = (L.rHelmBack + L.brimW * 0.58 + L.napeFlare * backWeight + 0.018 * S * frontWeight) * Math.cos(a);
        const rimY = L.shellCenterY - L.headH * (0.04 + 0.14 * backWeight - 0.04 * frontWeight);
        brimLoopPts.push([radX, rimY, radZ]);
        void azDeg;
    }
    const rimEdging = markNamedPart(makeMesh('helmet_rim_edging', makeTaperedTube(brimLoopPts, 0.010 * S, 36, 8, { closed: true }), matTrim));
    animGroup.add(rimEdging);

    // ---- Secondary: Front Leather Shield + Maltese Cross Decal + Brass Eagle Finial ----
    const shieldPts = [
        [0, 0.072 * S],
        [0.056 * S, 0.054 * S],
        [0.058 * S, -0.018 * S],
        [0.036 * S, -0.056 * S],
        [0, -0.068 * S],
        [-0.036 * S, -0.056 * S],
        [-0.058 * S, -0.018 * S],
        [-0.056 * S, 0.054 * S]
    ];
    const frontShieldAnchor = shellSurfacePt(0, 38, 0.006 * S);
    const frontShield = markNamedPart(makeMesh('front_leather_shield', makeBeveledExtrude(shieldPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), matLeather));
    frontShield.position.set(frontShieldAnchor[0], frontShieldAnchor[1], frontShieldAnchor[2]);
    frontShield.rotation.x = -0.34;
    animGroup.add(frontShield);
    mountSurfaceDecal('front_shield_decal', frontShield, matShieldDecal, [0.104 * S, 0.126 * S], { face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto' });

    const finialBasePt = shellSurfacePt(0, 56, 0.002 * S);
    const eagleGroup = markNamedPart(makeGroup('brass_eagle_finial'));
    eagleGroup.position.set(finialBasePt[0], finialBasePt[1], finialBasePt[2]);
    eagleGroup.rotation.x = -0.22;
    const eagleBody = makeMesh('eagle_finial_body', makeRoundedBox(0.038 * S, 0.044 * S, 0.034 * S, 0.010 * S, 2, 2.5), matBrass);
    const eagleWingPts = [[-0.046 * S, 0.014 * S], [-0.014 * S, 0.022 * S], [0.014 * S, 0.022 * S], [0.046 * S, 0.014 * S], [0.032 * S, -0.012 * S], [-0.032 * S, -0.012 * S]];
    const eagleWings = makeMesh('eagle_finial_wings', makeBeveledExtrude(eagleWingPts, 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), matBrass);
    eagleWings.position.set(0, 0.006 * S, 0.008 * S);
    eagleGroup.add(eagleBody, eagleWings);
    animGroup.add(eagleGroup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rivet = makeMesh(`shield_rivet_${tag}`, new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass);
        rivet.position.set(sgn * 0.038 * S, -0.036 * S, 0.011 * S);
        frontShield.add(rivet);
    }

    // ---- Secondary: Hinged Polycarbonate Face Shield (Zeroed visor_pivot + Offset Group) ----
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * (78 * Math.PI / 180), 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'riot_shield',
        visorThick: 0.007 * S,
        domeBulge: 0.022 * S,
        visorBotElevDeg: -36,
        rimOverlapDeg: 3,
        pivotOrigin: [0, L.visorPivotY - L.shellCenterY, L.visorPivotZ],
        segA: 28,
        segR: 12
    });
    const visorMesh = markNamedPart(makeMesh('visor_face_shield', visorGeo, matVisor, false));
    visorOffset.add(visorMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boss = makeMesh(`visor_mount_boss_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, 0.042 * S, 0.009 * S, 2, 2.4), matSteel);
        boss.position.set(sgn * (L.trunnionX - 0.016 * S), L.visorPivotY, L.visorPivotZ);
        animGroup.add(boss);

        const armPts = [
            [sgn * L.trunnionX, 0, 0],
            [sgn * (L.trunnionX - 0.004 * S), -0.010 * S, 0.045 * S],
            [sgn * (L.trunnionX - 0.024 * S), -0.018 * S, 0.095 * S]
        ];
        const visorArm = makeMesh(`visor_trunnion_arm_${tag}`, makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 8, { profile: 'strap', aspect: 0.55 }), matSteel);
        const knobGeo = makeLatheProfile([[0, -0.012 * S], [0.018 * S, -0.012 * S], [0.020 * S, -0.004 * S], [0.018 * S, 0.010 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 12);
        const knob = makeMesh(`visor_tension_knob_${tag}`, knobGeo, matBrass);
        knob.position.set(sgn * (L.trunnionX + 0.006 * S), 0, 0);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        visorOffset.add(visorArm, knob);
    }

    // ---- Secondary: Inner Padded Liner + Chinstraps ----
    const linerBandPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        linerBandPts.push([Math.sin(a) * (L.rHelmSide - 0.026 * S), L.shellCenterY + 0.012 * S, Math.cos(a) * (L.rHelmBack - 0.026 * S)]);
    }
    const innerLiner = makeMesh('inner_suspension_band', makeTaperedTube(linerBandPts, 0.012 * S, 24, 8, { closed: true }), matTrim);
    animGroup.add(innerLiner);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapPts = [
            [sgn * (L.rHelmSide - 0.024 * S), L.shellCenterY - 0.01 * S, 0.015 * S],
            [sgn * (L.rHelmSide - 0.036 * S), L.shellCenterY - 0.13 * S, 0.048 * S],
            [sgn * 0.042 * S, L.shellCenterY - 0.21 * S, 0.088 * S],
            [sgn * 0.008 * S, L.shellCenterY - 0.22 * S, 0.095 * S]
        ];
        const chinStrap = makeMesh(`chinstrap_${tag}`, makeTaperedTube(strapPts, 0.010 * S, 12, 6, { profile: 'strap', aspect: 0.35 }), matTrim);
        animGroup.add(chinStrap);
    }
    const chinBuckle = makeMesh('chinstrap_buckle', makeRoundedBox(0.034 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBrass);
    chinBuckle.position.set(0, L.shellCenterY - 0.22 * S, 0.096 * S);
    animGroup.add(chinBuckle);

    // ---- Tertiary: 4 High-Vis Reflective Tetrahedrons + Rear Brass Hanging D-Ring ----
    const refCoords = [
        { name: 'reflector_fl', az: 52, el: 28 },
        { name: 'reflector_fr', az: -52, el: 28 },
        { name: 'reflector_bl', az: 132, el: 24 },
        { name: 'reflector_br', az: -132, el: 24 }
    ];
    const refTriPts = [[0, 0.026 * S], [0.028 * S, -0.020 * S], [-0.028 * S, -0.020 * S]];
    for (const rc of refCoords) {
        const pt = shellSurfacePt(rc.az, rc.el, 0.003 * S);
        const refMesh = makeMesh(rc.name, makeBeveledExtrude(refTriPts, 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }), matReflector);
        refMesh.position.set(pt[0], pt[1], pt[2]);
        const azRad = (rc.az * Math.PI) / 180;
        const elRad = (rc.el * Math.PI) / 180;
        refMesh.lookAt(pt[0] + Math.sin(azRad) * Math.cos(elRad), pt[1] + Math.sin(elRad), pt[2] + Math.cos(azRad) * Math.cos(elRad));
        animGroup.add(refMesh);
    }

    const dRingAnchorZ = -(L.rHelmBack + L.brimW * 0.35 + L.napeFlare * 0.55);
    const dRingAnchorY = L.shellCenterY - L.headH * 0.16;
    const dRingBracket = makeMesh('rear_hang_bracket', makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4), matSteel);
    dRingBracket.position.set(0, dRingAnchorY + 0.006 * S, dRingAnchorZ + 0.012 * S);
    const dRingPts = [
        [-0.016 * S, 0, 0],
        [-0.020 * S, -0.024 * S, -0.008 * S],
        [0, -0.034 * S, -0.012 * S],
        [0.020 * S, -0.024 * S, -0.008 * S],
        [0.016 * S, 0, 0]
    ];
    const rearDRing = makeMesh('rear_brass_d_ring', makeTaperedTube(dRingPts, 0.005 * S, 12, 8), matBrass);
    rearDRing.position.set(0, dRingAnchorY, dRingAnchorZ + 0.006 * S);
    animGroup.add(dRingBracket, rearDRing);

    // ---- Structure Knob 1: Thermal Nomex Neck Shroud (Back & Ear Curtain) ----
    if (hasNeckShroud) {
        const shroudW = 0.44 * S * fitClearance;
        const shroudH = 0.155 * S;
        const shroudGeo = makeSubdividedSheet(shroudW, shroudH, 0.010 * S, {
            segX: 18,
            segY: 8,
            topWidthRatio: 1.0,
            bottomWidthRatio: 1.18,
            curveZ: 0.024 * S,
            wrapCurvX: 2.2 / S,
            pleatAmp: 0.007 * S,
            pleatCount: 5,
            centered: false
        });
        const neckShroud = markNamedPart(makeMesh('neck_shroud_curtain', shroudGeo, matShroud));
        neckShroud.position.set(0, L.shroudTopY, L.shroudTopZ);
        neckShroud.rotation.y = Math.PI;
        animGroup.add(neckShroud);

        const trimGeo = makeSubdividedSheet(shroudW * 1.16, 0.022 * S, 0.012 * S, {
            segX: 16,
            segY: 2,
            topWidthRatio: 1.0,
            bottomWidthRatio: 1.02,
            curveZ: 0.004 * S,
            wrapCurvX: 2.2 / S,
            pleatAmp: 0.005 * S,
            pleatCount: 5,
            centered: false
        });
        const shroudTrim = makeMesh('neck_shroud_hivis_trim', trimGeo, matReflector);
        shroudTrim.position.set(0, L.shroudTopY - shroudH + 0.024 * S, L.shroudTopZ - 0.022 * S);
        shroudTrim.rotation.y = Math.PI;
        animGroup.add(shroudTrim);

        for (const [idx, sx] of [-0.095 * S, 0, 0.095 * S].entries()) {
            const snap = makeMesh(`neck_shroud_snap_${idx + 1}`, new THREE.SphereGeometry(0.008 * S, 8, 6), matBrass);
            snap.position.set(sx, L.shroudTopY - 0.012 * S, L.shroudTopZ - 0.008 * S + Math.abs(sx) * 0.25);
            animGroup.add(snap);
        }
    }

    // ---- Structure Knob 2: Asymmetric Side-Mounted Tactical Rescue Torch ----
    if (hasSideTorch) {
        const torchGroup = markNamedPart(makeGroup('side_rescue_torch'));
        torchGroup.position.set(L.torchX, L.torchY, L.torchZ);

        const clampArm = makeMesh('torch_clamp_bracket', makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.4), matSteel);
        clampArm.position.set(0.022 * S, -0.006 * S, 0);

        const barrelProfile = [
            [0, -L.torchLen * 0.5],
            [L.rTorch * 0.85, -L.torchLen * 0.5],
            [L.rTorch * 0.92, -L.torchLen * 0.36],
            [L.rTorch * 0.86, -L.torchLen * 0.06],
            [L.rTorch * 0.96, L.torchLen * 0.16],
            [L.rTorch * 1.24, L.torchLen * 0.28],
            [L.rTorch * 1.28, L.torchLen * 0.5],
            [0, L.torchLen * 0.5]
        ];
        const torchBody = makeMesh('torch_barrel_body', makeLatheProfile(barrelProfile, 16), matSteel);
        torchBody.rotation.x = Math.PI * 0.5;

        const torchRing = makeMesh('torch_bezel_ring', makeLatheProfile([
            [0, 0], [L.rTorch * 1.32, 0], [L.rTorch * 1.32, 0.014 * S], [0, 0.014 * S]
        ], 16), matBrass);
        torchRing.rotation.x = Math.PI * 0.5;
        torchRing.position.set(0, 0, L.torchLen * 0.38);

        const torchLens = makeMesh('torch_led_lens', new THREE.SphereGeometry(L.rTorch * 1.06, 14, 10), matTorchLens, false);
        torchLens.scale.set(1, 1, 0.38);
        torchLens.position.set(0, 0, L.torchLen * 0.49);

        const tailSwitch = makeMesh('torch_tail_switch', new THREE.CylinderGeometry(L.rTorch * 0.52, L.rTorch * 0.58, 0.014 * S, 10), matReflector);
        tailSwitch.rotation.x = Math.PI * 0.5;
        tailSwitch.position.set(0, 0, -L.torchLen * 0.51);

        torchGroup.add(clampArm, torchBody, torchRing, torchLens, tailSwitch);
        animGroup.add(torchGroup);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addAutoCollider([helmetShell, dorsalComb, rimEdging], { name: 'col_helmet_shell', type: 'box', parentNode: animGroup, pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider([visorMesh], { name: 'col_visor_shield', type: 'box', parentNode: visorPivot, pad: 0.004 * S, layer: 'equipment' });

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