// Asset: rocket_parachute_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Dual-booster vinyl-chibi rocket parachute backpack with host-conformed straps, hinged chute hatch,
// pop-up pilot chute bundle, gimbaled thruster nozzles, and asymmetric ripcord telemetry canister.

export const meta = {
    id: 'rocket_parachute_pack',
    name: 'Rocket Parachute Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'rocket_boost', 'parachute_deploy'],
    sceneTags: ['backpack', 'wearable', 'rocket', 'parachute', 'scifi', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'orbital_white', 'stealth_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        boosterSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasSideCanister: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Launch Ready',
            values: { colorway: 'rescue_orange', strapMode: 'worn', boosterSize: 1.0, openAmount: 0.0, hasSideCanister: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stowed',
            values: { colorway: 'rescue_orange', strapMode: 'tucked', boosterSize: 0.85, openAmount: 0.0, hasSideCanister: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital Boost',
            values: { colorway: 'orbital_white', strapMode: 'worn', boosterSize: 1.25, openAmount: 0.5, hasSideCanister: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stealth Drop',
            values: { colorway: 'stealth_cobalt', strapMode: 'worn', boosterSize: 1.05, openAmount: 0.25, hasSideCanister: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Chute Deployed',
            values: { colorway: 'orbital_white', strapMode: 'tucked', boosterSize: 1.15, openAmount: 1.0, hasSideCanister: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['eva_space_helmet', 'tactical_jet_glider', 'emergency_flare_gun', 'orbital_drop_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'orbital_white', 'stealth_cobalt'], 'rescue_orange');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const boosterSize = clamp(options.boosterSize, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideCanister = options.hasSideCanister !== undefined ? Boolean(options.hasSideCanister) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, boosterSize, openAmount, hasSideCanister, nightMode, scale: S });

    const PALETTES = {
        rescue_orange: {
            primary: '#E85D2A',
            chute: '#F2EFE9',
            strap: '#3D352E',
            metal: '#B8C4D0',
            darkMetal: '#3A414A',
            accent: '#D4A24C',
            core: '#00E5FF'
        },
        orbital_white: {
            primary: '#EDF2F7',
            chute: '#C93B4B',
            strap: '#4A5568',
            metal: '#D4A24C',
            darkMetal: '#38404B',
            accent: '#E85D2A',
            core: '#FF9E2C'
        },
        stealth_cobalt: {
            primary: '#2B4C7E',
            chute: '#363C46',
            strap: '#262A30',
            metal: '#9AA6B2',
            darkMetal: '#2E333B',
            accent: '#56A846',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const packW = 0.25 * S;
    const packH = 0.36 * S;
    const packD = 0.145 * S;
    const rTank = 0.058 * S * boosterSize;
    const tankH = 0.31 * S * boosterSize;
    const nozzleH = 0.075 * S * boosterSize;
    const rNozzle = 0.046 * S * boosterSize;
    const backClearZ = Math.max(0.032 * S, (clr.backClearZ || 0.025) * S);

    const L = strictLayout({
        S,
        boosterSize,
        backClearZ,
        backplateW: 0.26 * S,
        backplateH: 0.35 * S,
        backplateD: 0.032 * S,
        swayY: 0.13 * S,
        swayZ: backClearZ,
        packW,
        packH,
        packD,
        packCenterY: -0.13 * S,
        packCenterZ: packD * 0.5 + 0.012 * S,
        packTopY: -0.13 * S + packH * 0.5,
        lidHingeZ: 0.020 * S,
        rTank,
        tankH,
        tankX: packW * 0.5 + rTank + 0.028 * S,
        tankY: -0.14 * S,
        tankZ: packD * 0.52 + 0.015 * S,
        nozzleH,
        rNozzle,
        rGauge: 0.044 * S,
        rCanister: 0.026 * S,
        strapAnchorX: Math.min(0.115 * S, (clr.torsoHalfW || 0.14) * 0.78 * S)
    });

    const matPrimary = makeMat('mat_pack_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matChute = makeMat('mat_chute_cloth', 'cloth_accent', {
        color: pal.chute,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_harness_strap', 'secondary_trim', {
        color: pal.strap,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_dark_frame', 'secondary_trim', {
        color: pal.darkMetal,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_accent_trim', 'metal_hardware', {
        color: pal.accent,
        roughness: 0.32,
        metalness: 0.48,
        hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_thruster_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_pack_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5B82E';
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 10);
            ctx.lineTo(i + 18, 10);
            ctx.lineTo(i - 10, 56);
            ctx.lineTo(i - 28, 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(18, 56, w - 36, h - 74);
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RKT-09', w * 0.5, h * 0.56, w - 56);
        ctx.fillStyle = '#F5B82E';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CHUTE BAY', w * 0.5, h * 0.80, w - 56);
    }, {
        width: 256,
        height: 256,
        roughness: 0.48,
        metalness: 0.08,
        transparent: true,
        alphaTest: 0.2
    });

    const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1A2028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
            ctx.strokeStyle = i >= 8 ? '#FF4D4D' : '#E2E8F0';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.6) * r * 0.65, cy + Math.sin(-0.6) * r * 0.65);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.52, r * 0.9);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.05,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        if (matByName.mat_pack_primary) matByName.mat_pack_primary.color.set(p.primary);
        if (matByName.mat_chute_cloth) matByName.mat_chute_cloth.color.set(p.chute);
        if (matByName.mat_harness_strap) matByName.mat_harness_strap.color.set(p.strap);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_dark_frame) matByName.mat_dark_frame.color.set(p.darkMetal);
        if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(p.accent);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(p.core);
            setDayEmissive(matByName.mat_thruster_core, p.core, 0.28);
            setNightEmissive(matByName.mat_thruster_core, p.core, 1.5);
        }
    });

    // ---- 1. Stationary Backplate & Host-Conformed Harness on animGroup ----
    const backplate = markNamedPart(makeMesh(
        'harness_backplate',
        makeRoundedBox(L.backplateW, L.backplateH, L.backplateD, 0.012 * S, 2, 2.4),
        matDarkMetal
    ));
    backplate.position.set(0, 0, L.backplateD * 0.5);
    animGroup.add(backplate);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? -1 : 1;
        const pad = makeMesh(
            `lumbar_pad_${side}`,
            makeRoundedBox(0.088 * S, 0.12 * S, 0.022 * S, 0.009 * S, 2, 2.5),
            matStrap
        );
        pad.position.set(sgn * 0.072 * S, -0.095 * S, 0.008 * S);
        animGroup.add(pad);

        const claspTop = makeMesh(
            `strap_clasp_top_${side}`,
            makeRoundedBox(0.048 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matMetal
        );
        claspTop.position.set(sgn * L.strapAnchorX, 0.145 * S, 0.020 * S);
        const claspBot = makeMesh(
            `strap_clasp_bot_${side}`,
            makeRoundedBox(0.048 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matMetal
        );
        claspBot.position.set(sgn * L.strapAnchorX, -0.145 * S, 0.020 * S);
        animGroup.add(claspTop, claspBot);

        if (strapMode === 'worn') {
            const startAnchor = [sgn * L.strapAnchorX, 0.145 * S, 0.020 * S];
            const endAnchor = [sgn * L.strapAnchorX, -0.145 * S, 0.020 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.040 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${side}`, strapGeo, matStrap));
            animGroup.add(strapMesh);
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_${side}`,
                makeTaperedTube(
                    [
                        [sgn * L.strapAnchorX, 0.14 * S, 0.020 * S],
                        [sgn * (L.strapAnchorX + 0.016 * S), 0.04 * S, 0.016 * S],
                        [sgn * (L.strapAnchorX + 0.016 * S), -0.06 * S, 0.016 * S],
                        [sgn * L.strapAnchorX, -0.14 * S, 0.020 * S]
                    ],
                    0.014 * S,
                    12,
                    8,
                    { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] }
                ),
                matStrap
            );
            animGroup.add(tuckedLoop);
        }
        void idx;
    }

    // ---- 2. Main Articulated Pack Body under pack_sway_pivot ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main Parachute Container Housing (Lower Hard Shell + Upper Chute Bay)
    const chuteHousing = markNamedPart(makeMesh(
        'parachute_container_body',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4),
        matPrimary
    ));
    chuteHousing.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(chuteHousing);

    // Recessed Outer Emblem Bay on +Z face (strictly proud of chuteHousing front)
    const frontRecess = markNamedPart(makeMesh(
        'pack_front_recess_bay',
        makeRecessedPanel(L.packW * 0.72, L.packH * 0.44, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { face: '+z' }),
        matDarkMetal
    ));
    frontRecess.position.set(0, L.packCenterY + 0.042 * S, L.packCenterZ + L.packD * 0.5 + 0.008 * S);
    packSwayPivot.add(frontRecess);

    mountSurfaceDecal('pack_badge_decal', frontRecess, matDecalBadge, [L.packW * 0.54, L.packH * 0.30], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.012 * S,
        surfaceOffset: 0.0045 * S,
        parent: packSwayPivot
    });

    // Lower Armored Bumper & Compression Straps
    const lowerBumper = makeMesh(
        'pack_lower_bumper',
        makeRoundedBox(L.packW * 1.04, 0.052 * S, L.packD * 1.04, 0.014 * S, 2, 2.3),
        matDarkMetal
    );
    lowerBumper.position.set(0, L.packCenterY - L.packH * 0.5 + 0.024 * S, L.packCenterZ);
    packSwayPivot.add(lowerBumper);

    for (const bandY of [L.packCenterY - 0.072 * S, L.packCenterY + 0.135 * S]) {
        const compStrap = makeMesh(
            `compression_strap_${bandY > L.packCenterY ? 'top' : 'bot'}`,
            makeRoundedBox(L.packW + 0.014 * S, 0.026 * S, L.packD + 0.014 * S, 0.006 * S, 2, 2.2),
            matStrap
        );
        compStrap.position.set(0, bandY, L.packCenterZ);
        packSwayPivot.add(compStrap);
    }

    // ---- 3. Central Fuel Pressure Core (core_pivot + Circular PSI Gauge) ----
    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        packSwayPivot,
        [0, L.packCenterY - 0.072 * S, L.packCenterZ + L.packD * 0.5 + 0.014 * S],
        {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }
    ));

    const gaugeBezelGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rGauge * 1.12, -0.010 * S],
        [L.rGauge * 1.14, 0.006 * S],
        [L.rGauge * 1.02, 0.016 * S],
        [L.rGauge * 0.88, 0.016 * S],
        [L.rGauge * 0.88, 0.006 * S],
        [0, 0.006 * S]
    ], 20);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matMetal);
    corePivot.add(gaugeBezel);

    const gaugeRingGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.0065 * S, 8, 20);
    const gaugeRing = makeMesh('pressure_core_ring', gaugeRingGeo, matCore, false);
    gaugeRing.position.set(0, 0, 0.015 * S);
    corePivot.add(gaugeRing);

    const gaugeFaceGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 0.86, 0],
        [L.rGauge * 0.86, 0.004 * S],
        [0, 0.004 * S]
    ], 20);
    gaugeFaceGeo.rotateX(Math.PI * 0.5);
    const gaugeFace = makeMesh('pressure_gauge_face', gaugeFaceGeo, matDarkMetal);
    gaugeFace.position.set(0, 0, 0.004 * S);
    corePivot.add(gaugeFace);

    mountSurfaceDecal('pressure_gauge_dial', gaugeFace, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: corePivot
    });

    const gaugeDomeGeo = makeLatheProfile([
        [0, 0.022 * S],
        [L.rGauge * 0.45, 0.020 * S],
        [L.rGauge * 0.78, 0.014 * S],
        [L.rGauge * 0.92, 0.006 * S],
        [0, 0.006 * S]
    ], 18);
    gaugeDomeGeo.rotateX(Math.PI * 0.5);
    const gaugeDome = makeMesh('pressure_gauge_glass', gaugeDomeGeo, matGlass, false);
    gaugeDome.position.set(0, 0, 0.008 * S);
    corePivot.add(gaugeDome);

    // ---- 4. Hinged Top Parachute Deployment Flap (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.packTopY, L.lidHingeZ], {
        role: 'chute_hatch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * 1.45, 0, 0],
        pos: [0, 0, 0]
    });

    const lidD = L.packD + 0.012 * S;
    const lidBody = markNamedPart(makeMesh(
        'chute_flap_lid',
        makeRoundedBox(L.packW * 0.96, 0.036 * S, lidD, 0.012 * S, 2, 2.5),
        matPrimary
    ));
    lidBody.position.set(0, 0.016 * S, lidD * 0.5 - 0.006 * S);
    flapLidOffset.add(lidBody);

    // Hinge knuckles along rear rim
    for (const hx of [-0.068 * S, 0.068 * S]) {
        const knuckleGeo = makeLatheProfile([
            [0, -0.018 * S],
            [0.012 * S, -0.018 * S],
            [0.012 * S, 0.018 * S],
            [0, 0.018 * S]
        ], 10);
        knuckleGeo.rotateZ(Math.PI * 0.5);
        const knuckle = makeMesh(`lid_hinge_knuckle_${hx < 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
        knuckle.position.set(hx, 0.004 * S, 0.002 * S);
        flapLidOffset.add(knuckle);
    }

    // Chunky grab handle & latch on top lid
    const lidHandle = makeMesh(
        'lid_grab_handle',
        makeTaperedTube(
            [
                [-0.055 * S, 0.030 * S, lidD * 0.62],
                [-0.048 * S, 0.056 * S, lidD * 0.62],
                [0.048 * S, 0.056 * S, lidD * 0.62],
                [0.055 * S, 0.030 * S, lidD * 0.62]
            ],
            0.0085 * S,
            12,
            8
        ),
        matAccent
    );
    const lidLatch = makeMesh(
        'lid_front_latch',
        makeRoundedBox(0.054 * S, 0.030 * S, 0.018 * S, 0.005 * S, 2, 2.2),
        matMetal
    );
    lidLatch.position.set(0, 0.006 * S, lidD - 0.004 * S);
    flapLidOffset.add(lidHandle, lidLatch);

    // ---- 5. Prismatic Pop-Up Parachute Canopy Bundle (chute_pack_pivot) ----
    const chutePackPivot = markNamedPart(mountPivotAtLocal('chute_pack_pivot', packSwayPivot, [0, L.packTopY - 0.025 * S, L.packCenterZ], {
        role: 'chute_deploy_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, 0.14 * S] },
        defaultOpenRatio: openAmount
    }));

    const chutePackOffset = makeOffsetGroup(chutePackPivot, 'chute_pack_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * 0.115 * S, 0]
    });

    const chuteBundle = markNamedPart(makeMesh(
        'folded_parachute_bundle',
        makeRoundedBox(L.packW * 0.78, 0.088 * S, L.packD * 0.74, 0.022 * S, 2, 2.6),
        matChute
    ));
    chuteBundle.position.set(0, -0.012 * S, 0);
    chutePackOffset.add(chuteBundle);

    const pilotCapGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.056 * S, 0.016 * S],
        [0.044 * S, 0.034 * S],
        [0.022 * S, 0.044 * S],
        [0, 0.046 * S]
    ], 16);
    const pilotCap = makeMesh('pilot_chute_dome', pilotCapGeo, matChute);
    pilotCap.position.set(0, 0.028 * S, 0);
    chutePackOffset.add(pilotCap);

    const pilotSpringRing = makeMesh(
        'pilot_chute_spring_ring',
        new THREE.TorusGeometry(0.050 * S, 0.006 * S, 8, 16),
        matMetal
    );
    pilotSpringRing.rotation.x = Math.PI * 0.5;
    pilotSpringRing.position.set(0, 0.032 * S, 0);
    chutePackOffset.add(pilotSpringRing);

    for (const rx of [-0.058 * S, 0.058 * S]) {
        const riser = makeMesh(
            `chute_riser_${rx < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.082 * S, 0.014 * S, 0.004 * S, 2, 2.2),
            matStrap
        );
        riser.position.set(rx, -0.028 * S, 0);
        chutePackOffset.add(riser);
    }

    // ---- 6. Twin Rocket Boosters & Gimbaled Thruster Nozzles (L = -X, R = +X) ----
    const tankProfile = [
        [0, -L.tankH * 0.5],
        [L.rTank * 0.80, -L.tankH * 0.5],
        [L.rTank * 0.96, -L.tankH * 0.42],
        [L.rTank, -L.tankH * 0.32],
        [L.rTank, L.tankH * 0.24],
        [L.rTank * 0.90, L.tankH * 0.36],
        [L.rTank * 0.58, L.tankH * 0.46],
        [L.rTank * 0.22, L.tankH * 0.52],
        [0, L.tankH * 0.54]
    ];
    const nozzleProfile = [
        [0, 0.012 * S],
        [L.rNozzle * 0.56, 0.012 * S],
        [L.rNozzle * 0.48, -L.nozzleH * 0.18],
        [L.rNozzle * 0.82, -L.nozzleH * 0.62],
        [L.rNozzle, -L.nozzleH],
        [L.rNozzle * 0.78, -L.nozzleH],
        [L.rNozzle * 0.56, -L.nozzleH * 0.55],
        [L.rNozzle * 0.36, -L.nozzleH * 0.18],
        [0, -L.nozzleH * 0.18]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const tx = sgn * L.tankX;

        const boosterTank = markNamedPart(makeMesh(
            `rocket_booster_tank_${side}`,
            makeLatheProfile(tankProfile, 18),
            matPrimary
        ));
        boosterTank.position.set(tx, L.tankY, L.tankZ);
        packSwayPivot.add(boosterTank);

        const noseTipGeo = makeLatheProfile([
            [0, L.tankH * 0.38],
            [L.rTank * 0.78, L.tankH * 0.38],
            [L.rTank * 0.56, L.tankH * 0.47],
            [L.rTank * 0.22, L.tankH * 0.53],
            [0, L.tankH * 0.555]
        ], 16);
        const noseTip = makeMesh(`rocket_nose_cap_${side}`, noseTipGeo, matAccent);
        noseTip.position.set(tx, L.tankY, L.tankZ);
        packSwayPivot.add(noseTip);

        // Two mounting clamp rings + structural struts bridging cleanly into the chute pack
        for (const [bIdx, clampY] of [L.tankY + L.tankH * 0.18, L.tankY - L.tankH * 0.22].entries()) {
            const clampRing = makeMesh(
                `booster_clamp_${bIdx + 1}_${side}`,
                new THREE.TorusGeometry(L.rTank + 0.005 * S, 0.011 * S, 8, 18),
                matMetal
            );
            clampRing.rotation.x = Math.PI * 0.5;
            clampRing.position.set(tx, clampY, L.tankZ);
            packSwayPivot.add(clampRing);

            makeStrutBetween(
                `booster_strut_${bIdx + 1}_${side}`,
                [sgn * (L.packW * 0.44), clampY, L.packCenterZ],
                [tx, clampY, L.tankZ],
                0.014 * S,
                matDarkMetal,
                { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
            );
        }

        // Stabilizer outer fin on each booster
        const fin = makeMesh(
            `booster_stabilizer_fin_${side}`,
            makeRoundedBox(0.014 * S, 0.11 * S * L.boosterSize, 0.052 * S, 0.004 * S, 2, 2.2),
            matDarkMetal
        );
        fin.position.set(tx + sgn * (L.rTank + 0.014 * S), L.tankY - L.tankH * 0.24, L.tankZ - 0.004 * S);
        fin.rotation.z = sgn * 0.16;
        packSwayPivot.add(fin);

        // Gimbaled Thruster Nozzle Pivot
        const thrusterPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${side}_pivot`,
            packSwayPivot,
            [tx, L.tankY - L.tankH * 0.5, L.tankZ],
            {
                role: 'thruster_gimbal',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-20, 20], z: [-15, 15] }
            }
        ));

        const gimbalCollar = makeMesh(
            `thruster_gimbal_collar_${side}`,
            new THREE.TorusGeometry(L.rTank * 0.62, 0.011 * S, 8, 16),
            matMetal
        );
        gimbalCollar.rotation.x = Math.PI * 0.5;
        thrusterPivot.add(gimbalCollar);

        const nozzleMesh = markNamedPart(makeMesh(
            `rocket_nozzle_${side}`,
            makeLatheProfile(nozzleProfile, 18),
            matDarkMetal
        ));
        thrusterPivot.add(nozzleMesh);

        const throatCoreGeo = makeLatheProfile([
            [0, -L.nozzleH * 0.20],
            [L.rNozzle * 0.44, -L.nozzleH * 0.20],
            [L.rNozzle * 0.56, -L.nozzleH * 0.62],
            [0, -L.nozzleH * 0.72]
        ], 14);
        const throatCore = makeMesh(`thruster_plasma_core_${side}`, throatCoreGeo, matCore, false);
        thrusterPivot.add(throatCore);

        addSocket(`thruster_fx_${side}`, thrusterPivot, [0, -L.nozzleH, 0], [Math.PI, 0, 0], {
            accepts: ['vfx_thruster']
        });

        addCollider({
            name: `col_booster_${side}`,
            type: 'capsule',
            parentNode: packSwayPivot,
            center: [tx, L.tankY - L.nozzleH * 0.25, L.tankZ],
            radius: L.rTank * 1.12,
            height: L.tankH + L.nozzleH * 0.8,
            axis: 'y',
            layer: 'equipment'
        });
    }

    // Lower Cross-Feed Fuel Manifold Pipe connecting Left & Right Boosters
    const crossFeedPipe = makeMesh(
        'fuel_crossfeed_pipe',
        makeTaperedTube(
            [
                [-L.tankX, L.tankY - L.tankH * 0.34, L.tankZ],
                [-L.tankX * 0.52, L.tankY - L.tankH * 0.40, L.packCenterZ + L.packD * 0.5 + 0.022 * S],
                [L.tankX * 0.52, L.tankY - L.tankH * 0.40, L.packCenterZ + L.packD * 0.5 + 0.022 * S],
                [L.tankX, L.tankY - L.tankH * 0.34, L.tankZ]
            ],
            0.011 * S,
            16,
            8
        ),
        matMetal
    );
    packSwayPivot.add(crossFeedPipe);

    // ---- 7. Asymmetric Narrative Cluster: Side Flare/Altimeter Canister + Ripcord & Antenna ----
    if (hasSideCanister) {
        const canX = L.packW * 0.5 + 0.022 * S;
        const canY = L.packCenterY + 0.095 * S;
        const canZ = L.packCenterZ + L.packD * 0.34;

        const canisterGeo = makeLatheProfile([
            [0, -0.068 * S],
            [L.rCanister, -0.068 * S],
            [L.rCanister, 0.056 * S],
            [L.rCanister * 0.72, 0.068 * S],
            [0, 0.068 * S]
        ], 14);
        const sideCanister = markNamedPart(makeMesh('reserve_flare_canister', canisterGeo, matAccent));
        sideCanister.position.set(canX, canY, canZ);
        sideCanister.rotation.z = -0.10;
        packSwayPivot.add(sideCanister);

        makeStrutBetween(
            'canister_mount_bracket',
            [L.packW * 0.42, canY, L.packCenterZ + L.packD * 0.2],
            [canX, canY, canZ],
            0.012 * S,
            matDarkMetal,
            { embed: 0.012 * S, radialSeg: 8, parent: packSwayPivot }
        );

        // Ripcord pull cable + chunky D-ring handle
        const ripcordCable = makeMesh(
            'ripcord_cable',
            makeTaperedTube(
                [
                    [L.packW * 0.34, L.packTopY - 0.035 * S, L.packCenterZ + L.packD * 0.44],
                    [canX + 0.028 * S, canY + 0.04 * S, canZ + 0.024 * S],
                    [canX + 0.036 * S, canY - 0.08 * S, canZ + 0.018 * S]
                ],
                0.0055 * S,
                12,
                6
            ),
            matDarkMetal
        );
        packSwayPivot.add(ripcordCable);

        const dRing = markNamedPart(makeMesh(
            'ripcord_d_ring',
            new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14),
            matAccent
        ));
        dRing.position.set(canX + 0.036 * S, canY - 0.098 * S, canZ + 0.018 * S);
        dRing.rotation.y = Math.PI * 0.25;
        packSwayPivot.add(dRing);

        // Opposite-side Telemetry Antenna (-X upper shoulder for balanced asymmetry)
        const antBaseX = -L.packW * 0.40;
        const antBaseY = L.packTopY - 0.018 * S;
        const antBaseZ = L.packCenterZ - L.packD * 0.16;
        const antMast = markNamedPart(makeMesh(
            'telemetry_antenna_mast',
            makeTaperedTube(
                [
                    [antBaseX, antBaseY - 0.012 * S, antBaseZ],
                    [antBaseX - 0.024 * S, antBaseY + 0.11 * S, antBaseZ - 0.010 * S],
                    [antBaseX - 0.036 * S, antBaseY + 0.19 * S, antBaseZ - 0.016 * S]
                ],
                [0.009 * S, 0.005 * S, 0.0035 * S],
                10,
                8
            ),
            matMetal
        ));
        packSwayPivot.add(antMast);

        const antBeacon = makeMesh(
            'telemetry_beacon_tip',
            new THREE.SphereGeometry(0.011 * S, 10, 8),
            matCore,
            false
        );
        antBeacon.position.set(antBaseX - 0.036 * S, antBaseY + 0.195 * S, antBaseZ - 0.016 * S);
        packSwayPivot.add(antBeacon);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', chutePackOffset, [0, 0.078 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_pack_container',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ],
        halfExtents: [L.packW * 0.54, L.packH * 0.52, L.packD * 0.56],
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