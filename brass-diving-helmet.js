// Asset: brass_diving_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Mark V Brass Diving Helmet with articulated flip-up viewport grille, side portholes, exhaust valve & dive lamp.
// Host-envelope-aware headgear (attach-point, hide_hair) with full 4-view detail and night-mode dive lamp.

export const meta = {
    id: 'brass_diving_helmet',
    name: 'Brass Diving Helmet',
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
    affordances: ['equippable_head', 'articulated_visor', 'deep_sea_gear'],
    sceneTags: ['helmet', 'diving', 'brass', 'steampunk', 'underwater', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_brass', options: ['classic_brass', 'verdigris_copper', 'abyssal_steel'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasDiveLamp: { type: 'boolean', group: 'structure', default: true },
        hasGrilleGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Mark V Brass',
            values: { colorway: 'classic_brass', fitClearance: 1.0, openAmount: 0.0, hasDiveLamp: true, hasGrilleGuards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lightweight Salvage',
            values: { colorway: 'classic_brass', fitClearance: 0.95, openAmount: 0.0, hasDiveLamp: false, hasGrilleGuards: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Verdigris Titan',
            values: { colorway: 'verdigris_copper', fitClearance: 1.15, openAmount: 0.2, hasDiveLamp: true, hasGrilleGuards: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Abyssal Night Open',
            values: { colorway: 'abyssal_steel', fitClearance: 1.05, openAmount: 0.8, hasDiveLamp: true, hasGrilleGuards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Copper Unlit Patrol',
            values: { colorway: 'verdigris_copper', fitClearance: 1.0, openAmount: 0.4, hasDiveLamp: false, hasGrilleGuards: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['deep_sea_diver', 'brass_diving_tank_pack', 'harpoon_launcher', 'underwater_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_brass', 'verdigris_copper', 'abyssal_steel'], 'classic_brass');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasDiveLamp = options.hasDiveLamp !== undefined ? Boolean(options.hasDiveLamp) : true;
    const hasGrilleGuards = options.hasGrilleGuards !== undefined ? Boolean(options.hasGrilleGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasDiveLamp, hasGrilleGuards, nightMode, scale: S });

    const PALETTES = {
        classic_brass: {
            primary: '#D4A24C',
            trim: '#9A6E2A',
            hardware: '#3E454E',
            rubber: '#2C3036',
            glass: '#8FD3F4',
            lamp: '#FF9E2C',
            plaqueBg: '#4E3716',
            plaqueText: '#F5D487'
        },
        verdigris_copper: {
            primary: '#B86E48',
            trim: '#4D8A7B',
            hardware: '#3A414A',
            rubber: '#2B2F34',
            glass: '#86DFD0',
            lamp: '#FF9E2C',
            plaqueBg: '#2E4C45',
            plaqueText: '#E8C39E'
        },
        abyssal_steel: {
            primary: '#6A7684',
            trim: '#D4A24C',
            hardware: '#2E343C',
            rubber: '#24282E',
            glass: '#7CE4FF',
            lamp: '#00E5FF',
            plaqueBg: '#232B34',
            plaqueText: '#B8D8E8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const expandMul = Math.max(1.16, fitClearance * 1.16);
    const rBonnet = Math.max(0.215 * S * expandMul, (clr.innerRx || 0.21 * S) * 1.14);
    const rNeckInner = Math.max(0.155 * S * fitClearance, (clr.innerRx || 0.17 * S) * 0.88);

    const L = strictLayout({
        S,
        headH,
        expandMul,
        headCenterY: -headH * 0.48,
        rBonnet,
        rNeckInner,
        rNeckOuter: rNeckInner + 0.048 * S,
        rCorseletOuter: rNeckInner + 0.135 * S,
        neckY: -headH * 0.48 - 0.175 * S,
        corseletY: -headH * 0.48 - 0.235 * S,
        trunnionX: rBonnet * 0.94,
        trunnionY: 0.055 * S,
        trunnionZ: 0.045 * S,
        rPortFront: 0.105 * S * fitClearance,
        rPortSide: 0.072 * S,
        rPortTop: 0.056 * S,
        rValve: 0.046 * S,
        rLamp: 0.042 * S,
        rBolt: 0.014 * S,
        openAngleRad: openAmount * (Math.PI * 0.44)
    });

    const matBrass = makeMat('mat_brass_body', 'primary_surface', {
        color: pal.primary,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_brass_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matHardware = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_rubber_gasket', 'cloth_accent', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_port_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.lamp,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.lamp,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.lamp,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.lamp,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matNameplateDecal = makeCanvasDecal('mat_nameplate_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueText;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        const corners = [[34, 34], [w - 34, 34], [34, h - 34], [w - 34, h - 34]];
        ctx.fillStyle = pal.plaqueText;
        for (const [cx, cy] of corners) {
            ctx.beginPath();
            ctx.arc(cx, cy, 8, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('MK-V DEEP SEA', w * 0.5, h * 0.38, w - 96);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('NO. 1924 · 300 FT', w * 0.5, h * 0.68, w - 96);
    }, {
        width: 512,
        height: 256,
        roughness: 0.34,
        metalness: 0.52,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
        if (matByName.mat_brass_body) matByName.mat_brass_body.color.set(p.primary);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.hardware);
        if (matByName.mat_rubber_gasket) matByName.mat_rubber_gasket.color.set(p.rubber);
        if (matByName.mat_port_glass) matByName.mat_port_glass.color.set(p.glass);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.lamp);
            setDayEmissive(matByName.mat_lamp_glow, p.lamp, 0.18);
            setNightEmissive(matByName.mat_lamp_glow, p.lamp, 1.55);
        }
    });

    // 1. Primary Bonnet Shell (double-walled watertight diving_helm)
    const helmCfg = {
        style: 'diving_helm',
        expand: L.expandMul,
        crownExpand: L.expandMul * 1.03,
        sideExpand: L.expandMul * 1.02,
        backExpand: L.expandMul * 1.03,
        wallThick: 0.022 * S,
        faceOpenHalfWDeg: 48,
        faceTopElevDeg: 28,
        faceBotElevDeg: -24,
        aperturePower: 2.1,
        rimBevel: 0.008 * S
    };
    const bonnetMesh = markNamedPart(makeMesh('helmet_bonnet', makeHelmetShell(L.headH, helmCfg), matBrass));
    bonnetMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(bonnetMesh);

    // 2. Crown Cap & Forged Lifting Bale (top-down focal detail)
    const crownCapGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.095 * S, 0.012 * S],
        [0.072 * S, 0.032 * S],
        [0.034 * S, 0.042 * S],
        [0, 0.044 * S]
    ], lodSeg(20, 12));
    const crownCap = markNamedPart(makeMesh('crown_dome_cap', crownCapGeo, matTrim));
    crownCap.position.set(0, L.headCenterY + L.rBonnet * 0.90, -0.005 * S);
    animGroup.add(crownCap);

    const crownLug = makeMesh('crown_lifting_lug', makeRoundedBox(0.034 * S, 0.038 * S, 0.056 * S, 0.008 * S, 2, 2.4), matHardware);
    crownLug.position.set(0, L.headCenterY + L.rBonnet * 0.90 + 0.044 * S, -0.005 * S);
    animGroup.add(crownLug);

    const baleRing = makeMesh(
        'crown_lifting_ring',
        new THREE.TorusGeometry(0.034 * S, 0.0075 * S, lodSeg(8, 6), lodSeg(18, 12)),
        matBrass
    );
    baleRing.position.set(0, L.headCenterY + L.rBonnet * 0.90 + 0.076 * S, -0.005 * S);
    baleRing.rotation.y = Math.PI * 0.5;
    animGroup.add(baleRing);

    // 3. Neck Locking Ring, Rubber Seal & Corselet Breastplate Collar
    const neckRingGeo = makeLatheProfile([
        [L.rNeckInner, 0],
        [L.rNeckOuter + 0.012 * S, 0],
        [L.rNeckOuter + 0.016 * S, 0.018 * S],
        [L.rNeckOuter + 0.006 * S, 0.046 * S],
        [L.rNeckInner + 0.008 * S, 0.056 * S],
        [L.rNeckInner, 0.052 * S],
        [L.rNeckInner, 0]
    ], lodSeg(28, 16));
    const neckRing = markNamedPart(makeMesh('neck_lock_ring', neckRingGeo, matTrim));
    neckRing.position.set(0, L.neckY, 0);
    animGroup.add(neckRing);

    const rubberSealGeo = makeLatheProfile([
        [L.rNeckInner - 0.002 * S, 0],
        [L.rNeckOuter + 0.020 * S, 0],
        [L.rNeckOuter + 0.020 * S, 0.014 * S],
        [L.rNeckInner - 0.002 * S, 0.014 * S],
        [L.rNeckInner - 0.002 * S, 0]
    ], lodSeg(24, 14));
    const rubberSeal = markNamedPart(makeMesh('neck_rubber_gasket', rubberSealGeo, matRubber));
    rubberSeal.position.set(0, L.neckY - 0.008 * S, 0);
    animGroup.add(rubberSeal);

    const corseletGeo = makeLatheProfile([
        [L.rNeckInner, 0.058 * S],
        [L.rNeckOuter + 0.014 * S, 0.056 * S],
        [L.rCorseletOuter * 0.86, 0.032 * S],
        [L.rCorseletOuter, 0.012 * S],
        [L.rCorseletOuter - 0.006 * S, -0.012 * S],
        [L.rCorseletOuter - 0.032 * S, -0.014 * S],
        [L.rNeckInner + 0.014 * S, 0.028 * S],
        [L.rNeckInner, 0.038 * S],
        [L.rNeckInner, 0.058 * S]
    ], lodSeg(30, 18), [1.06, 1.0, 0.96]);
    const corselet = markNamedPart(makeMesh('corselet_breastplate', corseletGeo, matBrass));
    corselet.position.set(0, L.corseletY, 0);
    animGroup.add(corselet);

    const strapRimGeo = makeLatheProfile([
        [L.rCorseletOuter - 0.028 * S, 0.008 * S],
        [L.rCorseletOuter + 0.006 * S, 0.008 * S],
        [L.rCorseletOuter + 0.008 * S, -0.008 * S],
        [L.rCorseletOuter - 0.026 * S, -0.008 * S],
        [L.rCorseletOuter - 0.028 * S, 0.008 * S]
    ], lodSeg(28, 16), [1.06, 1.0, 0.96]);
    const corseletStrap = markNamedPart(makeMesh('corselet_brail_strap', strapRimGeo, matTrim));
    corseletStrap.position.set(0, L.corseletY - 0.002 * S, 0);
    animGroup.add(corseletStrap);

    // 8 Chunky Breastplate Wing-Nut Bolts
    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt * 1.15, 0],
        [L.rBolt * 1.15, 0.010 * S],
        [L.rBolt * 0.75, 0.024 * S],
        [0, 0.028 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bx = Math.sin(ang) * (L.rCorseletOuter - 0.014 * S) * 1.05;
        const bz = Math.cos(ang) * (L.rCorseletOuter - 0.014 * S) * 0.95;
        const bolt = makeMesh(`corselet_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(bx, L.corseletY + 0.006 * S, bz);
        bolt.rotation.x = Math.cos(ang) * 0.32;
        bolt.rotation.z = -Math.sin(ang) * 0.32;
        animGroup.add(bolt);
    }

    // Front Manufacturer Escutcheon Plaque + Engraved Decal
    const plaqueHost = markNamedPart(makeMesh(
        'front_nameplate_plate',
        makeRoundedBox(0.115 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, 2.2),
        matTrim
    ));
    plaqueHost.position.set(0, L.corseletY + 0.028 * S, (L.rCorseletOuter - 0.048 * S) * 0.96);
    plaqueHost.rotation.x = -0.44;
    animGroup.add(plaqueHost);
    mountSurfaceDecal('nameplate_decal', plaqueHost, matNameplateDecal, [0.102 * S, 0.046 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 4. Hinged Front Viewport & Armored Grille (visor_pivot -> visor_open_offset)
    const trunnionBossGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.028 * S, 0.024 * S],
        [0.018 * S, 0.032 * S],
        [0, 0.032 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boss = makeMesh(`visor_trunnion_${tag}`, trunnionBossGeo, matHardware);
        boss.position.set(sgn * (L.trunnionX - 0.012 * S), L.headCenterY + L.trunnionY, L.trunnionZ);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(boss);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal(
        'visor_pivot',
        animGroup,
        [0, L.headCenterY + L.trunnionY, L.trunnionZ],
        {
            role: 'visor_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const visorOpenOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-L.openAngleRad, 0, 0]
    });

    const visorGlassGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'eva_dome',
        domeBulge: 0.022 * S,
        visorThick: 0.012 * S,
        pivotOrigin: [0, L.trunnionY, L.trunnionZ]
    });
    const visorGlass = markNamedPart(makeMesh('visor_front_glass', visorGlassGeo, matGlass, false));
    visorOpenOffset.add(visorGlass);

    const visorFrontZ = L.rBonnet * 0.96 - L.trunnionZ;
    const visorFrontY = -L.trunnionY + 0.008 * S;

    const frontBezel = markNamedPart(makeMesh(
        'visor_front_bezel',
        new THREE.TorusGeometry(L.rPortFront, 0.018 * S, lodSeg(12, 8), lodSeg(26, 16)),
        matTrim
    ));
    frontBezel.position.set(0, visorFrontY, visorFrontZ);
    visorOpenOffset.add(frontBezel);

    const frontGasket = makeMesh(
        'visor_inner_gasket',
        new THREE.TorusGeometry(L.rPortFront * 0.96, 0.012 * S, lodSeg(8, 6), lodSeg(20, 12)),
        matRubber
    );
    frontGasket.position.set(0, visorFrontY, visorFrontZ - 0.014 * S);
    visorOpenOffset.add(frontGasket);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `visor_hinge_arm_${tag}`,
            [sgn * L.trunnionX, 0, 0],
            [sgn * (L.rPortFront * 0.94), visorFrontY + 0.024 * S, visorFrontZ - 0.004 * S],
            [0.012 * S, 0.010 * S],
            matTrim,
            { embed: 0.012 * S, parent: visorOpenOffset }
        );
    }

    const visorLatch = makeMesh('visor_wing_latch', makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.3), matHardware);
    visorLatch.position.set(0, visorFrontY - L.rPortFront - 0.012 * S, visorFrontZ + 0.006 * S);
    visorOpenOffset.add(visorLatch);

    if (hasGrilleGuards) {
        const gR = L.rPortFront + 0.004 * S;
        const gZ = visorFrontZ + 0.018 * S;
        const barH = makeMesh(
            'visor_grille_horiz',
            makeTaperedTube([
                [-gR, visorFrontY, visorFrontZ],
                [-gR * 0.52, visorFrontY, gZ],
                [gR * 0.52, visorFrontY, gZ],
                [gR, visorFrontY, visorFrontZ]
            ], 0.0085 * S, lodSeg(12, 8), 8),
            matBrass
        );
        const barV = makeMesh(
            'visor_grille_vert',
            makeTaperedTube([
                [0, visorFrontY - gR, visorFrontZ],
                [0, visorFrontY - gR * 0.52, gZ],
                [0, visorFrontY + gR * 0.52, gZ],
                [0, visorFrontY + gR, visorFrontZ]
            ], 0.0085 * S, lodSeg(12, 8), 8),
            matBrass
        );
        const grilleHub = makeMesh(
            'visor_grille_center_boss',
            makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 10),
            matTrim
        );
        grilleHub.position.set(0, visorFrontY, gZ - 0.004 * S);
        grilleHub.rotation.x = Math.PI * 0.5;
        visorOpenOffset.add(barH, barV, grilleHub);
    }

    // 5. Left & Right Side Portholes + Top Brow Observation Port
    const sideHousingGeo = makeLatheProfile([
        [L.rPortSide * 0.78, -0.032 * S],
        [L.rPortSide * 1.18, -0.032 * S],
        [L.rPortSide * 1.22, 0.018 * S],
        [L.rPortSide * 1.08, 0.032 * S],
        [L.rPortSide * 0.84, 0.032 * S],
        [L.rPortSide * 0.78, 0.016 * S],
        [L.rPortSide * 0.78, -0.032 * S]
    ], lodSeg(20, 12));
    const sideLensGeo = makeLatheProfile([
        [0, 0],
        [L.rPortSide * 0.86, 0],
        [L.rPortSide * 0.84, 0.014 * S],
        [L.rPortSide * 0.48, 0.024 * S],
        [0, 0.028 * S]
    ], lodSeg(16, 10));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.rBonnet * 0.90);
        const py = L.headCenterY + 0.016 * S;
        const pz = 0.022 * S;
        const rotZ = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

        const sideBezel = markNamedPart(makeMesh(`porthole_side_${tag}_bezel`, sideHousingGeo, matTrim));
        sideBezel.position.set(px, py, pz);
        sideBezel.rotation.z = rotZ;
        animGroup.add(sideBezel);

        const sideGlass = makeMesh(`porthole_side_${tag}_glass`, sideLensGeo, matGlass, false);
        sideGlass.position.set(px + sgn * 0.012 * S, py, pz);
        sideGlass.rotation.z = rotZ;
        animGroup.add(sideGlass);

        if (hasGrilleGuards) {
            const barOutX = px + sgn * 0.042 * S;
            const barBaseX = px + sgn * 0.024 * S;
            const sBarV = makeMesh(
                `porthole_side_${tag}_guard_v`,
                makeTaperedTube([
                    [barBaseX, py - L.rPortSide * 1.05, pz],
                    [barOutX, py - L.rPortSide * 0.45, pz],
                    [barOutX, py + L.rPortSide * 0.45, pz],
                    [barBaseX, py + L.rPortSide * 1.05, pz]
                ], 0.0065 * S, 8, 6),
                matBrass
            );
            const sBarH = makeMesh(
                `porthole_side_${tag}_guard_h`,
                makeTaperedTube([
                    [barBaseX, py, pz - L.rPortSide * 1.05],
                    [barOutX, py, pz - L.rPortSide * 0.45],
                    [barOutX, py, pz + L.rPortSide * 0.45],
                    [barBaseX, py, pz + L.rPortSide * 1.05]
                ], 0.0065 * S, 8, 6),
                matBrass
            );
            animGroup.add(sBarV, sBarH);
        }
    }

    // Top Brow Observation Port
    const topPortBezelGeo = makeLatheProfile([
        [L.rPortTop * 0.76, -0.028 * S],
        [L.rPortTop * 1.18, -0.028 * S],
        [L.rPortTop * 1.18, 0.016 * S],
        [L.rPortTop * 1.02, 0.026 * S],
        [L.rPortTop * 0.78, 0.026 * S],
        [L.rPortTop * 0.76, -0.028 * S]
    ], lodSeg(18, 12));
    const topPortLensGeo = makeLatheProfile([
        [0, 0],
        [L.rPortTop * 0.82, 0],
        [L.rPortTop * 0.76, 0.012 * S],
        [0, 0.020 * S]
    ], lodSeg(14, 10));
    const topPortY = L.headCenterY + L.rBonnet * 0.66;
    const topPortZ = L.rBonnet * 0.62;
    const topPortTiltX = 0.78;

    const topBezel = markNamedPart(makeMesh('porthole_top_bezel', topPortBezelGeo, matTrim));
    topBezel.position.set(0, topPortY, topPortZ);
    topBezel.rotation.x = topPortTiltX;
    animGroup.add(topBezel);

    const topGlass = makeMesh('porthole_top_glass', topPortLensGeo, matGlass, false);
    topGlass.position.set(0, topPortY + 0.008 * S, topPortZ + 0.008 * S);
    topGlass.rotation.x = topPortTiltX;
    animGroup.add(topGlass);

    // 6. Right-Side Exhaust Valve Handwheel (valve_pivot)
    const valveBodyPos = [-(L.rBonnet * 0.90), L.headCenterY - 0.072 * S, 0.078 * S];
    const valveHousing = makeMesh(
        'exhaust_valve_housing',
        makeLatheProfile([[0, -0.028 * S], [0.026 * S, -0.028 * S], [0.024 * S, 0.018 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]], 12),
        matTrim
    );
    valveHousing.position.set(valveBodyPos[0], valveBodyPos[1], valveBodyPos[2]);
    valveHousing.rotation.z = Math.PI * 0.5;
    valveHousing.rotation.y = 0.35;
    animGroup.add(valveHousing);

    const valvePivot = markNamedPart(mountPivotAtLocal(
        'valve_pivot',
        animGroup,
        [valveBodyPos[0] - 0.034 * S, valveBodyPos[1], valveBodyPos[2] + 0.012 * S],
        {
            role: 'exhaust_valve',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-180, 180] }
        }
    ));
    const valveWheelRim = makeMesh(
        'exhaust_valve_wheel',
        new THREE.TorusGeometry(L.rValve, 0.008 * S, 8, lodSeg(18, 12)),
        matHardware
    );
    valveWheelRim.rotation.y = Math.PI * 0.5;
    const valveHub = makeMesh(
        'exhaust_valve_hub',
        makeLatheProfile([[0, -0.010 * S], [0.013 * S, -0.010 * S], [0.013 * S, 0.010 * S], [0, 0.012 * S]], 10),
        matBrass
    );
    valveHub.rotation.z = Math.PI * 0.5;
    valvePivot.add(valveWheelRim, valveHub);

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        makeStrutBetween(
            `exhaust_valve_spoke_${i + 1}`,
            [0, 0, 0],
            [0, Math.cos(a) * L.rValve, Math.sin(a) * L.rValve],
            0.005 * S,
            matHardware,
            { embed: 0.004 * S, parent: valvePivot }
        );
    }

    // 7. Rear Air-Supply Manifold, Non-Return Elbow & Comms Gland (back_34 detail)
    const rearZ = -(L.rBonnet * 0.92);
    const rearManifold = markNamedPart(makeMesh(
        'rear_air_manifold',
        makeRoundedBox(0.11 * S, 0.095 * S, 0.068 * S, 0.016 * S, 2, 2.4),
        matTrim
    ));
    rearManifold.position.set(0, L.headCenterY - 0.035 * S, rearZ);
    animGroup.add(rearManifold);

    const airElbow = markNamedPart(makeMesh(
        'rear_air_elbow',
        makeTaperedTube([
            [0.022 * S, L.headCenterY - 0.035 * S, rearZ + 0.015 * S],
            [0.028 * S, L.headCenterY - 0.042 * S, rearZ - 0.056 * S],
            [0.032 * S, L.headCenterY - 0.115 * S, rearZ - 0.064 * S]
        ], [0.024 * S, 0.022 * S, 0.026 * S], lodSeg(14, 10), 10),
        matBrass
    ));
    animGroup.add(airElbow);

    const hoseCollar = makeMesh(
        'rear_hose_collar',
        makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.022 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 12),
        matRubber
    );
    hoseCollar.position.set(0.032 * S, L.headCenterY - 0.140 * S, rearZ - 0.064 * S);
    animGroup.add(hoseCollar);

    const commsGland = makeMesh(
        'rear_comms_gland',
        makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0.012 * S, 0.044 * S], [0, 0.044 * S]], 10),
        matHardware
    );
    commsGland.position.set(-0.028 * S, L.headCenterY - 0.032 * S, rearZ - 0.024 * S);
    commsGland.rotation.x = -Math.PI * 0.5;
    animGroup.add(commsGland);

    // 8. Asymmetric Left-Temple Dive Lamp (hasDiveLamp structure knob)
    if (hasDiveLamp) {
        const lampX = L.rBonnet * 0.88 + 0.055 * S;
        const lampY = L.headCenterY + 0.118 * S;
        const lampZ = 0.068 * S;

        const lampBracket = markNamedPart(makeMesh(
            'dive_lamp_bracket',
            makeTaperedTube([
                [L.rBonnet * 0.72, L.headCenterY + 0.105 * S, 0.042 * S],
                [L.rBonnet * 0.90, lampY + 0.008 * S, 0.056 * S],
                [lampX, lampY, lampZ]
            ], [0.016 * S, 0.013 * S, 0.014 * S], 10, 8),
            matHardware
        ));
        animGroup.add(lampBracket);

        const lampBodyGeo = makeLatheProfile([
            [0, -0.048 * S],
            [L.rLamp * 0.74, -0.048 * S],
            [L.rLamp * 0.96, -0.012 * S],
            [L.rLamp * 1.12, 0.038 * S],
            [L.rLamp * 0.92, 0.046 * S],
            [0, 0.046 * S]
        ], lodSeg(16, 10));
        const lampBody = markNamedPart(makeMesh('dive_lamp_housing', lampBodyGeo, matTrim));
        lampBody.position.set(lampX, lampY, lampZ);
        lampBody.rotation.x = Math.PI * 0.5;
        animGroup.add(lampBody);

        const lampLensGeo = makeLatheProfile([
            [0, 0],
            [L.rLamp * 0.88, 0],
            [L.rLamp * 0.82, 0.010 * S],
            [0, 0.016 * S]
        ], lodSeg(14, 10));
        const lampLens = markNamedPart(makeMesh('dive_lamp_lens', lampLensGeo, matLampGlow, false));
        lampLens.position.set(lampX, lampY, lampZ + 0.044 * S);
        lampLens.rotation.x = Math.PI * 0.5;
        animGroup.add(lampLens);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('air_intake', animGroup, [0.032 * S, L.headCenterY - 0.140 * S, rearZ - 0.064 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['pipe_port']
    });

    addCollider({
        name: 'col_helmet_bonnet',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.01 * S, 0],
        radius: L.rBonnet * 1.05,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helmet_corselet',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.corseletY + 0.02 * S, 0],
        halfExtents: [L.rCorseletOuter * 1.06, 0.045 * S, L.rCorseletOuter * 0.96],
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