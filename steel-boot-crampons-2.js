// Asset: steel_boot_crampons | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Dual-unit articulated alpine boot crampons mounted on an expedition back-rack harness
// Features hinged heel-bail & toe-bail locks, 10-point serrated ice spikes, and optional ice-axe loop

export const meta = {
    id: 'steel_boot_crampons',
    name: 'Steel Boot Crampons',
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
    affordances: ['equippable_back', 'articulated_bail_clamp', 'customizable_colorway'],
    sceneTags: ['crampons', 'boots', 'climbing', 'alpine', 'ice', 'wearable', 'backpack', 'gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'alpine_orange',
            options: ['alpine_orange', 'glacier_titanium', 'expedition_brass']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        strapMode: {
            type: 'select',
            group: 'proportion',
            default: 'worn',
            options: ['tucked', 'worn']
        },
        frameLength: {
            type: 'number',
            group: 'proportion',
            default: 0.30,
            min: 0.25,
            max: 0.36,
            step: 0.01
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        hasFrontMonopoints: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.20,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Alpine Expedition Rig',
            values: {
                colorway: 'alpine_orange',
                accentColor: '',
                strapMode: 'worn',
                frameLength: 0.30,
                openAmount: 0.0,
                hasFrontMonopoints: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Trail Spikes',
            values: {
                colorway: 'glacier_titanium',
                accentColor: '',
                strapMode: 'tucked',
                frameLength: 0.25,
                openAmount: 0.0,
                hasFrontMonopoints: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Glacier Assault',
            values: {
                colorway: 'expedition_brass',
                accentColor: '',
                strapMode: 'worn',
                frameLength: 0.36,
                openAmount: 0.4,
                hasFrontMonopoints: true,
                nightMode: false,
                scale: 1.20
            }
        },
        night_or_state: {
            label: 'Night Rescue Beacon',
            values: {
                colorway: 'alpine_orange',
                accentColor: '#00E5FF',
                strapMode: 'worn',
                frameLength: 0.32,
                openAmount: 0.8,
                hasFrontMonopoints: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Tucked Titanium Rack',
            values: {
                colorway: 'glacier_titanium',
                accentColor: '#FF9E2C',
                strapMode: 'tucked',
                frameLength: 0.34,
                openAmount: 0.2,
                hasFrontMonopoints: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'alpine_climbing_pickaxe',
        'insulated_expedition_backpack',
        'thermal_snow_goggles',
        'coiled_climbing_rope'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_orange', 'glacier_titanium', 'expedition_brass'], 'alpine_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'worn');
    const frameLength = clamp(options.frameLength, 0.25, 0.36, 0.30);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasFrontMonopoints = options.hasFrontMonopoints !== undefined ? Boolean(options.hasFrontMonopoints) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({
        colorway, accentColor, strapMode, frameLength, openAmount, hasFrontMonopoints, nightMode, scale: S
    });

    const PALETTES = {
        alpine_orange: {
            steel: '#B8C4D0',
            darkIron: '#3A414A',
            pad: '#E05A2B',
            strap: '#2E333B',
            hardware: '#D4A24C',
            beacon: '#FF9E2C'
        },
        glacier_titanium: {
            steel: '#C8D4E0',
            darkIron: '#2F3640',
            pad: '#2F6FD6',
            strap: '#3A414A',
            hardware: '#8FD3F4',
            beacon: '#00E5FF'
        },
        expedition_brass: {
            steel: '#9EAAB8',
            darkIron: '#3B2F26',
            pad: '#C93B4B',
            strap: '#5A3A22',
            hardware: '#D4A24C',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_orange;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        frameLen: frameLength * S,
        unitSpanX: 0.095 * S,
        unitWidth: 0.115 * S,
        rackW: 0.34 * S,
        rackH: 0.34 * S,
        rackD: 0.048 * S,
        mountZ: Math.max(0.024 * S, (clr.backClearZ || 0.025) * S),
        plateThick: 0.014 * S,
        spikeH: 0.044 * S,
        bailH: 0.088 * S,
        openAmount,
        hasFrontMonopoints
    });

    const matSteel = makeMat('mat_crampon_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_crampon_iron', 'secondary_trim', {
        color: pal.darkIron,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matAntiBallPad = makeMat('mat_crampon_pad', 'primary_surface', {
        color: pal.pad,
        roughness: 0.68,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matStrap = makeMat('mat_crampon_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_crampon_brass', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matBeacon = makeMat('mat_crampon_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_crampon_steel) matByName.mat_crampon_steel.color.set(p.steel);
        if (matByName.mat_crampon_iron) matByName.mat_crampon_iron.color.set(p.darkIron);
        if (matByName.mat_crampon_pad) matByName.mat_crampon_pad.color.set(p.pad);
        if (matByName.mat_crampon_strap) matByName.mat_crampon_strap.color.set(p.strap);
        if (matByName.mat_crampon_brass) matByName.mat_crampon_brass.color.set(p.hardware);
        if (matByName.mat_crampon_beacon) {
            matByName.mat_crampon_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_crampon_beacon, bHex, 0.22);
            setNightEmissive(matByName.mat_crampon_beacon, bHex, 1.45);
        }
    });

    // 1. Stationary Back Mount Clasp & Optional Conformed Harness Straps on animGroup
    const backMountPad = markNamedPart(makeMesh(
        'crampon_back_mount_pad',
        makeRoundedBox(0.20 * S, 0.16 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matDarkIron
    ));
    backMountPad.position.set(0, 0.06 * S, L.mountZ * 0.5);
    animGroup.add(backMountPad);

    if (strapMode === 'worn') {
        for (const [sIdx, sgn] of [[-1, -1], [1, 1]]) {
            const startAnchor = [sgn * 0.085 * S, 0.12 * S, L.mountZ * 0.5];
            const endAnchor = [sgn * 0.115 * S, -0.14 * S, L.mountZ * 0.5];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.036 * S,
                strapThick: 0.009 * S
            });
            const strapMesh = makeMesh(`crampon_harness_strap_${sIdx < 0 ? 'l' : 'r'}`, strapGeo, matStrap);
            animGroup.add(strapMesh);
        }
    }

    // 2. Main Articulated Carrier Rack Pivot (Strict -4 deg negative X cap to prevent back clipping)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, 0.12 * S, L.mountZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Sculpted Carrier Dock Board with Recessed Bay
    const rackBoardGeo = makeRecessedPanel(
        L.rackW, L.rackH, L.rackD,
        0.028 * S, 0.016 * S, 0.008 * S,
        { upAxis: '+z' }
    );
    const rackBoard = markNamedPart(makeMesh('crampon_carrier_rack', rackBoardGeo, matDarkIron));
    rackBoard.position.set(0, -0.11 * S, L.rackD * 0.5);
    packSwayPivot.add(rackBoard);
    rackBoardGeo.dispose();

    // Top & Bottom Carrier Crossbars + Beacon Transponder
    const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.92, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    const topCrossbar = makeMesh('crampon_rack_top_bar', topBarGeo, matSteel);
    topCrossbar.position.set(0, 0.045 * S, L.rackD + 0.008 * S);
    const botCrossbar = makeMesh('crampon_rack_bot_bar', topBarGeo, matSteel);
    botCrossbar.position.set(0, -0.265 * S, L.rackD + 0.008 * S);
    packSwayPivot.add(topCrossbar, botCrossbar);
    topBarGeo.dispose();

    // Alpine Safety Stencil Decal on Top Crossbar
    const matBadgeDecal = makeCanvasDecal('mat_crampon_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#E05A2B';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.78);
        ctx2d.lineTo(w * 0.42, h * 0.24);
        ctx2d.lineTo(w * 0.58, h * 0.58);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.lineTo(w * 0.84, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ALPINE-10', w * 0.5, h * 0.88, w - 24);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.20 });

    mountSurfaceDecal('crampon_rack_badge_decal', topCrossbar, matBadgeDecal, [0.12 * S, 0.022 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // Center Avalanche Rescue Beacon Module (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, -0.11 * S, L.rackD + 0.018 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const beaconHousing = makeMesh(
        'crampon_beacon_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.082 * S, 0.024 * S, 0.007 * S, 2, 2.4)),
        matBrass
    );
    const beaconCore = makeMesh(
        'crampon_beacon_lens',
        makeRoundedBox(0.026 * S, 0.054 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matBeacon,
        false
    );
    beaconCore.position.set(0, 0, 0.008 * S);
    corePivot.add(beaconHousing, beaconCore);

    // Shared Geometries for Left & Right Crampon Units
    const halfLen = L.frameLen * 0.5;
    const foreLen = L.frameLen * 0.44;
    const heelLen = L.frameLen * 0.42;
    const uW = L.unitWidth;

    const foreFramePts = [
        [-uW * 0.36, -foreLen * 0.45],
        [uW * 0.36, -foreLen * 0.45],
        [uW * 0.48, 0.0],
        [uW * 0.34, foreLen * 0.48],
        [-uW * 0.34, foreLen * 0.48],
        [-uW * 0.48, 0.0]
    ];
    const forePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        foreFramePts, L.plateThick, 0.003 * S,
        { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ));

    const heelFramePts = [
        [-uW * 0.34, -heelLen * 0.48],
        [uW * 0.34, -heelLen * 0.48],
        [uW * 0.44, 0.0],
        [uW * 0.36, heelLen * 0.45],
        [-uW * 0.36, heelLen * 0.45],
        [-uW * 0.44, 0.0]
    ];
    const heelPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        heelFramePts, L.plateThick, 0.003 * S,
        { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ));

    const antiBallForeGeo = makeRoundedBox(uW * 0.72, foreLen * 0.74, 0.014 * S, 0.005 * S, 2, 2.4);
    const antiBallHeelGeo = makeRoundedBox(uW * 0.68, heelLen * 0.72, 0.014 * S, 0.005 * S, 2, 2.4);
    const linkBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.frameLen * 0.56, 0.010 * S, 0.003 * S, 1, 2.4));

    const spikePts = [
        [-0.009 * S, 0],
        [0.009 * S, 0],
        [0.006 * S, L.spikeH * 0.65],
        [0, L.spikeH],
        [-0.006 * S, L.spikeH * 0.65]
    ];
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        spikePts, 0.007 * S, 0.0018 * S,
        { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));

    const frontPointPts = [
        [-0.010 * S, 0],
        [0.010 * S, 0],
        [0.005 * S, L.spikeH * 1.18],
        [-0.002 * S, L.spikeH * 1.32],
        [-0.008 * S, L.spikeH * 0.75]
    ];
    const frontSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        frontPointPts, 0.008 * S, 0.002 * S,
        { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));

    // Build Left (-X in back-mount space) & Right (+X in back-mount space) Crampon Assemblies
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const unitRoot = markNamedPart(makeGroup(`crampon_unit_${side}`));
        unitRoot.position.set(sgn * L.unitSpanX, -0.11 * S, L.rackD + 0.022 * S);
        packSwayPivot.add(unitRoot);

        // Forefoot Steel Frame + Orange/Blue Anti-Balling Pad
        const forePlate = markNamedPart(makeMesh(`crampon_fore_plate_${side}`, forePlateGeo, matSteel));
        forePlate.position.set(0, halfLen * 0.48, 0.012 * S);
        unitRoot.add(forePlate);

        const forePad = makeMesh(`crampon_fore_pad_${side}`, antiBallForeGeo, matAntiBallPad);
        forePad.position.set(0, halfLen * 0.48, 0.003 * S);
        unitRoot.add(forePad);

        // Heel Steel Frame + Anti-Balling Pad
        const heelPlate = markNamedPart(makeMesh(`crampon_heel_plate_${side}`, heelPlateGeo, matSteel));
        heelPlate.position.set(0, -halfLen * 0.48, 0.012 * S);
        unitRoot.add(heelPlate);

        const heelPad = makeMesh(`crampon_heel_pad_${side}`, antiBallHeelGeo, matAntiBallPad);
        heelPad.position.set(0, -halfLen * 0.48, 0.003 * S);
        unitRoot.add(heelPad);

        // Center Flex Linking Bar + Brass Sizing Pin
        const linkBar = makeMesh(`crampon_link_bar_${side}`, linkBarGeo, matDarkIron);
        linkBar.position.set(sgn * 0.005 * S, 0, 0.008 * S);
        const linkRivet = makeMesh(
            `crampon_link_rivet_${side}`,
            new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.026 * S, 8),
            matBrass
        );
        linkRivet.rotation.x = Math.PI * 0.5;
        linkRivet.position.set(sgn * 0.005 * S, 0, 0.012 * S);
        unitRoot.add(linkBar, linkRivet);

        // 6 Vertical Downward Spikes (Pointing outward along +Z)
        const spikeCoords = [
            [-uW * 0.38, halfLen * 0.72, 1],
            [uW * 0.38, halfLen * 0.72, 2],
            [-uW * 0.42, halfLen * 0.22, 3],
            [uW * 0.42, halfLen * 0.22, 4],
            [-uW * 0.36, -halfLen * 0.35, 5],
            [uW * 0.36, -halfLen * 0.35, 6]
        ];
        for (const [sx, sy, idx] of spikeCoords) {
            const spk = makeMesh(`crampon_spike_${side}_${idx}`, spikeGeo, matSteel);
            spk.rotation.x = Math.PI * 0.5;
            spk.position.set(sx, sy, 0.012 * S);
            unitRoot.add(spk);
        }

        // Optional Dual Front Monopoints (Structure Knob)
        if (L.hasFrontMonopoints) {
            for (const [fIdx, fx] of [[1, -uW * 0.18], [2, uW * 0.18]]) {
                const fSpk = makeMesh(`crampon_frontpoint_${side}_${fIdx}`, frontSpikeGeo, matSteel);
                fSpk.rotation.x = Math.PI * 0.32;
                fSpk.position.set(fx, halfLen * 0.90, 0.010 * S);
                unitRoot.add(fSpk);
            }
        }

        // Articulated Toe Wire Bail Pivot (Hinged at forefoot ears)
        const toeBailPivot = markNamedPart(mountPivotAtLocal(
            `toe_bail_${side}_pivot`,
            unitRoot,
            [0, halfLen * 0.68, 0.014 * S],
            {
                role: 'bail_clamp',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-45, 25] },
                defaultOpenRatio: L.openAmount
            }
        ));
        const toeBailOffset = makeOffsetGroup(toeBailPivot, `toe_bail_${side}_offset`, {
            rot: [-L.openAmount * 0.52, 0, 0]
        });
        const toeWirePts = [
            [-uW * 0.38, 0, 0],
            [-uW * 0.40, 0.018 * S, L.bailH * 0.72],
            [-uW * 0.22, 0.026 * S, L.bailH],
            [uW * 0.22, 0.026 * S, L.bailH],
            [uW * 0.40, 0.018 * S, L.bailH * 0.72],
            [uW * 0.38, 0, 0]
        ];
        const toeBailMesh = makeMesh(
            `crampon_toe_bail_${side}`,
            makeTaperedTube(toeWirePts, 0.0055 * S, 12, 6),
            matSteel
        );
        toeBailOffset.add(toeBailMesh);

        // Articulated Heel Lever Bail Pivot (Hinged at heel base, folds down when openAmount > 0)
        const heelBailPivot = markNamedPart(mountPivotAtLocal(
            `heel_bail_${side}_pivot`,
            unitRoot,
            [0, -halfLen * 0.78, 0.014 * S],
            {
                role: 'heel_lever_lock',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [0, 65] },
                defaultOpenRatio: L.openAmount
            }
        ));
        const heelBailOffset = makeOffsetGroup(heelBailPivot, `heel_bail_${side}_offset`, {
            rot: [L.openAmount * 0.78, 0, 0]
        });
        const heelWirePts = [
            [-uW * 0.34, 0, 0],
            [-uW * 0.36, -0.012 * S, L.bailH * 0.76],
            [uW * 0.36, -0.012 * S, L.bailH * 0.76],
            [uW * 0.34, 0, 0]
        ];
        const heelBailWire = makeMesh(
            `crampon_heel_wire_${side}`,
            makeTaperedTube(heelWirePts, 0.0055 * S, 10, 6),
            matSteel
        );
        const heelCamLever = markNamedPart(makeMesh(
            `crampon_heel_lever_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(uW * 0.56, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4)),
            matAntiBallPad
        ));
        heelCamLever.position.set(0, -0.018 * S, L.bailH * 0.78);

        // Cross-Ankle Cinch Strap Loop & Brass Buckle
        const ankleStrapPts = [
            [-uW * 0.36, -0.010 * S, L.bailH * 0.72],
            [-uW * 0.44, 0.065 * S, L.bailH * 0.88],
            [0, 0.095 * S, L.bailH * 1.02],
            [uW * 0.44, 0.065 * S, L.bailH * 0.88],
            [uW * 0.36, -0.010 * S, L.bailH * 0.72]
        ];
        const ankleStrap = makeMesh(
            `crampon_ankle_strap_${side}`,
            makeTaperedTube(ankleStrapPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 2.2 }),
            matStrap
        );
        const strapBuckle = makeMesh(
            `crampon_strap_buckle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        strapBuckle.position.set(sgn * uW * 0.28, 0.075 * S, L.bailH * 0.96);

        heelBailOffset.add(heelBailWire, heelCamLever, ankleStrap, strapBuckle);
    }

    forePlateGeo.dispose();
    heelPlateGeo.dispose();
    antiBallForeGeo.dispose();
    antiBallHeelGeo.dispose();
    linkBarGeo.dispose();
    spikeGeo.dispose();
    frontSpikeGeo.dispose();

    // 3. Hardware Interface Contracts: Standard Sockets & Physics Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'backpack'
    });
    addSocket('top_stack', packSwayPivot, [0, 0.065 * S, L.rackD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('hip_sheath_l', packSwayPivot, [-L.rackW * 0.52, -0.11 * S, L.rackD * 0.5], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
    });

    addCollider({
        name: 'col_crampon_rack',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, -0.11 * S, L.rackD + 0.045 * S],
        halfExtents: [L.rackW * 0.52, L.rackH * 0.54, 0.068 * S],
        layer: 'equipment'
    });
    addAutoCollider(backMountPad, {
        name: 'col_crampon_mount',
        type: 'box',
        parentNode: animGroup,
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