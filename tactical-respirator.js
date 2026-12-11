// Asset: tactical_respirator | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
// Articulated jaw respirator with twin angled filters, foldable temple harness & optional flip-up HUD visor.

export const meta = {
    id: 'tactical_respirator',
    name: 'Tactical Respirator',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'articulated_mask', 'flip_visor'],
    sceneTags: ['respirator', 'tactical', 'mask', 'wearable', 'scifi', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_ops', options: ['stealth_ops', 'hazmat_amber', 'arctic_recon'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        filterSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasTacticalVisor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Stealth Ops Sealed',
            values: { colorway: 'stealth_ops', fitClearance: 1.0, filterSize: 1.0, hasTacticalVisor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low-Profile Half Mask',
            values: { colorway: 'stealth_ops', fitClearance: 0.92, filterSize: 0.8, hasTacticalVisor: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hazmat Rig',
            values: { colorway: 'hazmat_amber', fitClearance: 1.15, filterSize: 1.25, hasTacticalVisor: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Visor Up',
            values: { colorway: 'stealth_ops', fitClearance: 1.0, filterSize: 1.1, hasTacticalVisor: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Recon Breather',
            values: { colorway: 'arctic_recon', fitClearance: 1.05, filterSize: 0.95, hasTacticalVisor: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_goggle_rig', 'hazard_oxygen_pack', 'cyber_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeStrutBetween, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_ops', 'hazmat_amber', 'arctic_recon'], 'stealth_ops');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const filterSize = clamp(options.filterSize, 0.8, 1.25, 1.0);
    const hasTacticalVisor = options.hasTacticalVisor !== undefined ? Boolean(options.hasTacticalVisor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, filterSize, hasTacticalVisor, openAmount, nightMode, scale: S });

    const PALETTES = {
        stealth_ops: {
            shell: '#3A414A',
            seal: '#262B32',
            hardware: '#9AA6B4',
            accent: '#D4A24C',
            glass: '#4FA8D5',
            emissive: '#00E5FF'
        },
        hazmat_amber: {
            shell: '#D99126',
            seal: '#2E333B',
            hardware: '#6B7480',
            accent: '#C93B4B',
            glass: '#7CC6E8',
            emissive: '#FF9E2C'
        },
        arctic_recon: {
            shell: '#DCE5EE',
            seal: '#444E5A',
            hardware: '#7A8899',
            accent: '#2F6FD6',
            glass: '#8FD3F4',
            emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_ops;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        bridgeZ: Math.max(0.016, clr.bridgeZ || 0.018) * S,
        templeHalfW: Math.max(0.148, clr.templeHalfW || 0.162) * S,
        templeLen: Math.max(0.195, clr.templeLen || 0.215) * S,
        snoutW: 0.118 * S,
        snoutH: 0.098 * S,
        snoutD: 0.088 * S,
        rFilter: 0.038 * S * filterSize,
        filterLen: 0.056 * S * filterSize,
        rValve: 0.025 * S,
        visorHalfW: Math.max(0.132, (clr.templeHalfW || 0.162) * 0.88) * S,
        visorH: 0.068 * S,
        jawPivotY: -0.018 * S,
        jawPivotZ: 0.026 * S,
        visorPivotY: 0.024 * S,
        visorPivotZ: 0.020 * S,
        templeY: 0.004 * S,
        templeZ: -0.026 * S
    });

    const matShell = makeMat('mat_resp_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matSeal = makeMat('mat_resp_seal', 'secondary_trim', {
        color: pal.seal,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_resp_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_resp_accent', 'cloth_accent', {
        color: pal.accent,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_resp_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_resp_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matValveDecal = makeCanvasDecal('mat_valve_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1E232A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.emissive;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, -Math.PI * 0.8, Math.PI * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#E8F1F8';
        ctx.font = `bold ${Math.round(w * 0.18)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('O2', cx, cy - h * 0.04, w * 0.55);
        ctx.fillStyle = pal.accent;
        ctx.font = `bold ${Math.round(w * 0.11)}px monospace`;
        ctx.fillText('98%', cx, cy + h * 0.18, w * 0.55);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.12,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_ops;
        if (matByName.mat_resp_shell) matByName.mat_resp_shell.color.set(p.shell);
        if (matByName.mat_resp_seal) matByName.mat_resp_seal.color.set(p.seal);
        if (matByName.mat_resp_hardware) matByName.mat_resp_hardware.color.set(p.hardware);
        if (matByName.mat_resp_accent) matByName.mat_resp_accent.color.set(p.accent);
        if (matByName.mat_resp_glass) matByName.mat_resp_glass.color.set(p.glass);
        if (matByName.mat_resp_emissive) {
            matByName.mat_resp_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_resp_emissive, p.emissive, 0.30);
            setNightEmissive(matByName.mat_resp_emissive, p.emissive, 1.55);
        }
        if (matByName.mat_valve_gauge_decal) {
            setDayEmissive(matByName.mat_valve_gauge_decal, p.emissive, 0.18);
            setNightEmissive(matByName.mat_valve_gauge_decal, p.emissive, 0.85);
        }
    });

    // 1. Primary Nasal Bridge, Face-Seal Gasket & Cheek Yokes (on animGroup)
    const bridgeSaddle = markNamedPart(makeMesh(
        'bridge_saddle',
        makeRoundedBox(0.068 * S, 0.036 * S, 0.038 * S, 0.011 * S, 2, 2.4, 0.88),
        matShell
    ));
    bridgeSaddle.position.set(0, 0.004 * S, L.bridgeZ + 0.008 * S);
    animGroup.add(bridgeSaddle);

    const browBumper = makeMesh(
        'brow_bumper',
        makeRoundedBox(0.096 * S, 0.020 * S, 0.032 * S, 0.006 * S, 2, 2.3),
        matHardware
    );
    browBumper.position.set(0, 0.022 * S, L.bridgeZ + 0.012 * S);
    animGroup.add(browBumper);

    const gasketPts = [
        [0, 0.014 * S, L.bridgeZ - 0.004 * S],
        [0.056 * S, 0.002 * S, L.bridgeZ - 0.014 * S],
        [0.096 * S, -0.024 * S, -0.018 * S],
        [0.072 * S, -0.076 * S, 0.004 * S],
        [0, -0.098 * S, 0.020 * S],
        [-0.072 * S, -0.076 * S, 0.004 * S],
        [-0.096 * S, -0.024 * S, -0.018 * S],
        [-0.056 * S, 0.002 * S, L.bridgeZ - 0.014 * S]
    ];
    const faceSealGasket = markNamedPart(makeMesh(
        'face_seal_gasket',
        makeTaperedTube(gasketPts, 0.012 * S, 28, 10, { closed: true, profile: 'round' }),
        matSeal
    ));
    animGroup.add(faceSealGasket);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const yokePts = [
            [sgn * 0.028 * S, 0.004 * S, L.bridgeZ + 0.012 * S],
            [sgn * (L.templeHalfW * 0.56), 0.006 * S, 0.010 * S],
            [sgn * (L.templeHalfW * 0.92), 0.005 * S, -0.008 * S],
            [sgn * L.templeHalfW, L.templeY, L.templeZ + 0.004 * S]
        ];
        const yoke = makeMesh(
            `cheek_yoke_${tag}`,
            makeTaperedTube(yokePts, [0.013 * S, 0.015 * S, 0.014 * S, 0.013 * S], 14, 8, {
                profile: 'strap',
                aspect: 0.55,
                normalHint: [0, 1, 0]
            }),
            matShell
        );
        animGroup.add(yoke);

        const browBolt = makeMesh(
            `brow_bolt_${tag}`,
            makeRoundedBox(0.012 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.2),
            matAccent
        );
        browBolt.position.set(sgn * 0.036 * S, 0.022 * S, L.bridgeZ + 0.024 * S);
        animGroup.add(browBolt);
    }

    // Asymmetric Left-Cheek Tactical Comms Transceiver Pod
    const commsPod = markNamedPart(makeMesh(
        'comms_pod_l',
        makeRoundedBox(0.022 * S, 0.036 * S, 0.044 * S, 0.006 * S, 2, 2.3),
        matHardware
    ));
    commsPod.position.set(L.templeHalfW * 0.96, -0.010 * S, -0.012 * S);
    animGroup.add(commsPod);

    const commsAntenna = makeMesh(
        'comms_antenna_l',
        makeTaperedTube([
            [L.templeHalfW * 0.97, 0.004 * S, -0.022 * S],
            [L.templeHalfW * 1.03, 0.052 * S, -0.032 * S],
            [L.templeHalfW * 1.05, 0.092 * S, -0.044 * S]
        ], [0.0055 * S, 0.0038 * S, 0.0024 * S], 10, 6),
        matSeal
    );
    const commsLed = makeMesh(
        'comms_led_l',
        makeRoundedBox(0.008 * S, 0.008 * S, 0.014 * S, 0.002 * S, 2, 2.2),
        matEmissive,
        false
    );
    commsLed.position.set(L.templeHalfW * 1.03, -0.002 * S, 0.002 * S);
    animGroup.add(commsAntenna, commsLed);

    // 2. Articulated Respirator Jaw & Twin Filter Canisters (mask_jaw_pivot)
    const maskJawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const maskJawOffset = makeOffsetGroup(maskJawPivot, 'mask_jaw_offset', {
        rot: [openAmount * 0.22, 0, 0]
    });

    const snoutHousing = markNamedPart(makeMesh(
        'snout_housing',
        makeRoundedBox(L.snoutW, L.snoutH, L.snoutD, 0.020 * S, 3, 2.4, 0.80),
        matShell
    ));
    snoutHousing.position.set(0, -0.036 * S, 0.036 * S);
    maskJawOffset.add(snoutHousing);

    const snoutCollar = makeMesh(
        'snout_armor_collar',
        makeRecessedPanel(L.snoutW * 0.78, L.snoutH * 0.76, 0.020 * S, 0.012 * S, 0.008 * S, 0.004 * S, { face: '+z' }),
        matHardware
    );
    snoutCollar.position.set(0, -0.036 * S, 0.076 * S);
    maskJawOffset.add(snoutCollar);

    const valveProfile = [
        [0, 0],
        [L.rValve * 1.12, 0],
        [L.rValve * 1.12, 0.012 * S],
        [L.rValve * 0.96, 0.020 * S],
        [L.rValve * 0.92, 0.022 * S],
        [0, 0.022 * S]
    ];
    const exhaleValve = markNamedPart(makeMesh(
        'exhale_valve_cap',
        makeLatheProfile(valveProfile, 20),
        matHardware
    ));
    exhaleValve.rotation.x = Math.PI * 0.5;
    exhaleValve.position.set(0, -0.024 * S, 0.078 * S);
    maskJawOffset.add(exhaleValve);

    mountSurfaceDecal('valve_gauge_decal', exhaleValve, matValveDecal, [L.rValve * 1.56, L.rValve * 1.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: maskJawOffset
    });

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `vocoder_louver_${i + 1}`,
            makeRoundedBox(0.056 * S, 0.0055 * S, 0.010 * S, 0.002 * S, 2, 2.2),
            matSeal
        );
        louver.position.set(0, (-0.054 - i * 0.010) * S, 0.083 * S);
        maskJawOffset.add(louver);
    }

    const vocoderLed = makeMesh(
        'vocoder_led_strip',
        makeRoundedBox(0.034 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 2, 2.2),
        matEmissive,
        false
    );
    vocoderLed.position.set(0, -0.004 * S, 0.083 * S);
    maskJawOffset.add(vocoderLed);

    const chinGuard = makeMesh(
        'chin_guard_plate',
        makeRoundedBox(L.snoutW * 0.84, 0.024 * S, 0.064 * S, 0.008 * S, 2, 2.4),
        matSeal
    );
    chinGuard.position.set(0, -0.086 * S, 0.026 * S);
    chinGuard.rotation.x = 0.24;
    maskJawOffset.add(chinGuard);

    // Twin Angled Side Filter Canisters
    const filterDrumProfile = [
        [0, 0],
        [L.rFilter * 0.72, 0],
        [L.rFilter * 0.82, L.filterLen * 0.14],
        [L.rFilter, L.filterLen * 0.22],
        [L.rFilter, L.filterLen * 0.84],
        [L.rFilter * 0.88, L.filterLen * 0.96],
        [L.rFilter * 0.68, L.filterLen],
        [0, L.filterLen]
    ];
    const filterBandProfile = [
        [0, 0],
        [L.rFilter * 1.04, 0],
        [L.rFilter * 1.04, L.filterLen * 0.22],
        [0, L.filterLen * 0.22]
    ];
    const filterLedProfile = [
        [0, 0],
        [L.rFilter * 0.94, 0],
        [L.rFilter * 0.94, 0.005 * S],
        [0, 0.005 * S]
    ];

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const mountStart = [sgn * (L.snoutW * 0.42), -0.044 * S, 0.036 * S];
        const mountEnd = [sgn * (L.snoutW * 0.42 + 0.032 * S), -0.052 * S, 0.050 * S];
        makeStrutBetween(`filter_bayonet_${tag}`, mountStart, mountEnd, [0.020 * S, 0.022 * S], matHardware, {
            embedA: 0.016 * S,
            embedB: 0.012 * S,
            radialSeg: 12,
            parent: maskJawOffset
        });

        const canisterGrp = new THREE.Group();
        canisterGrp.name = `filter_canister_grp_${tag}`;
        canisterGrp.position.set(mountEnd[0], mountEnd[1], mountEnd[2]);
        canisterGrp.rotation.set(0.32, sgn * 0.48, -sgn * Math.PI * 0.42);
        maskJawOffset.add(canisterGrp);

        const drum = markNamedPart(makeMesh(`filter_canister_${tag}`, makeLatheProfile(filterDrumProfile, 20), matShell));
        const hazardBand = makeMesh(`filter_hazard_band_${tag}`, makeLatheProfile(filterBandProfile, 20), matAccent);
        hazardBand.position.y = L.filterLen * 0.44;
        const ledRing = makeMesh(`filter_led_ring_${tag}`, makeLatheProfile(filterLedProfile, 18), matEmissive, false);
        ledRing.position.y = L.filterLen * 0.88;
        const capNut = makeMesh(
            `filter_cap_nut_${tag}`,
            makeRoundedBox(L.rFilter * 0.56, 0.010 * S, L.rFilter * 0.56, 0.003 * S, 2, 2.2),
            matHardware
        );
        capNut.position.y = L.filterLen + 0.002 * S;
        canisterGrp.add(drum, hazardBand, ledRing, capNut);
    }

    // 3. Optional Articulated Flip-Up Tactical Goggle / HUD Visor (frame_flip_pivot)
    if (hasTacticalVisor) {
        const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
            role: 'visor_flip',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] },
            defaultOpenRatio: openAmount
        }));
        const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', {
            rot: [-openAmount * (Math.PI * 0.44), 0, 0]
        });

        const hingeBar = makeMesh(
            'visor_hinge_bar',
            makeRoundedBox(0.088 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.3),
            matHardware
        );
        hingeBar.position.set(0, 0, 0.006 * S);
        frameFlipOffset.add(hingeBar);

        const arcSamples = 9;
        const visorPath = [];
        const topRimPts = [];
        const botRimPts = [];
        for (let i = 0; i < arcSamples; i++) {
            const u = -1 + (2 * i) / (arcSamples - 1);
            const ang = u * 1.05;
            const px = Math.sin(ang) * L.visorHalfW;
            const pz = 0.022 * S + Math.cos(ang) * 0.042 * S - 0.014 * S;
            visorPath.push([px, 0.036 * S, pz]);
            topRimPts.push([px, 0.036 * S + L.visorH * 0.48, pz + 0.002 * S]);
            botRimPts.push([px, 0.036 * S - L.visorH * 0.48, pz + 0.002 * S]);
        }

        const visorLensGeo = makeLoftSurface(
            visorPath,
            [
                { t: 0.0, profile: 'rect', scaleX: L.visorH * 0.44, scaleY: 0.005 * S },
                { t: 0.5, profile: 'rect', scaleX: L.visorH * 0.50, scaleY: 0.006 * S },
                { t: 1.0, profile: 'rect', scaleX: L.visorH * 0.44, scaleY: 0.005 * S }
            ],
            { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const visorLens = markNamedPart(makeMesh('visor_lens_shield', visorLensGeo, matGlass, false));
        frameFlipOffset.add(visorLens);

        const visorFrameTop = makeMesh(
            'visor_frame_top',
            makeTaperedTube(topRimPts, 0.0085 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
            matShell
        );
        const visorFrameBot = makeMesh(
            'visor_frame_bot',
            makeTaperedTube(botRimPts, 0.0075 * S, 18, 8, { profile: 'd_trim', normalHint: [0, -1, 0] }),
            matHardware
        );
        frameFlipOffset.add(visorFrameTop, visorFrameBot);

        // Asymmetric Right-Side Thermal Rangefinder Module
        const rangefinder = markNamedPart(makeMesh(
            'visor_hud_pod_r',
            makeRoundedBox(0.024 * S, 0.026 * S, 0.048 * S, 0.006 * S, 2, 2.3),
            matShell
        ));
        rangefinder.position.set(-L.visorHalfW * 0.88, 0.056 * S, 0.020 * S);
        const opticLens = makeMesh(
            'visor_optic_led_r',
            makeRoundedBox(0.012 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matEmissive,
            false
        );
        opticLens.position.set(-L.visorHalfW * 0.88, 0.056 * S, 0.045 * S);
        frameFlipOffset.add(rangefinder, opticLens);

        addCollider({
            name: 'col_visor_shield',
            type: 'box',
            parentNode: frameFlipPivot,
            center: [0, 0.036 * S, 0.034 * S],
            halfExtents: [L.visorHalfW * 0.95, L.visorH * 0.58, 0.032 * S],
            layer: 'equipment'
        });
    }

    // 4. Foldable Side Temple Arms & Rear Magnetic Harness Straps (temple_l/r_pivot)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${tag}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.templeY, L.templeZ],
            {
                role: 'temple_arm',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] }
            }
        ));

        const hingeKnuckle = makeMesh(
            `temple_hinge_${tag}`,
            makeRoundedBox(0.018 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.3),
            matHardware
        );
        templePivot.add(hingeKnuckle);

        const armPts = [
            [0, 0, 0],
            [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.38],
            [sgn * 0.002 * S, -0.002 * S, -L.templeLen * 0.72],
            [-sgn * (L.templeHalfW * 0.34), -0.012 * S, -L.templeLen * 0.96],
            [-sgn * (L.templeHalfW * 0.88), -0.014 * S, -L.templeLen]
        ];
        const templeArm = makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, [0.012 * S, 0.013 * S, 0.014 * S, 0.015 * S, 0.016 * S], 18, 8, {
                profile: 'strap',
                aspect: 0.42,
                normalHint: [0, 1, 0]
            }),
            matSeal
        );
        const strapBuckle = makeMesh(
            `strap_buckle_${tag}`,
            makeRoundedBox(0.014 * S, 0.028 * S, 0.026 * S, 0.004 * S, 2, 2.3),
            matHardware
        );
        strapBuckle.position.set(sgn * 0.005 * S, 0.002 * S, -L.templeLen * 0.48);

        const rearClasp = makeMesh(
            `rear_clasp_${tag}`,
            makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matAccent
        );
        rearClasp.position.set(-sgn * (L.templeHalfW * 0.86), -0.014 * S, -L.templeLen);

        templePivot.add(templeArm, strapBuckle, rearClasp);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });
    addSocket('vfx_exhaust', maskJawOffset, [0, -0.024 * S, 0.104 * S], [0, 0, 0], {
        accepts: ['vfx_breath', 'vfx_status']
    });

    addCollider({
        name: 'col_mask_core',
        type: 'box',
        parentNode: maskJawPivot,
        center: [0, -0.042 * S, 0.042 * S],
        halfExtents: [L.snoutW * 0.92, L.snoutH * 0.65, L.snoutD * 0.72],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_harness_envelope',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, -L.templeLen * 0.45],
        halfExtents: [L.templeHalfW * 1.04, 0.045 * S, L.templeLen * 0.56],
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