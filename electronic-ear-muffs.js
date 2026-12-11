// Asset: electronic_ear_muffs | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Electronic active noise-canceling ear protection muffs with folding yoke hinges,
// directional ambient mics, knurled rotary gain dial, coiled bridge cable, and optional boom mic.

export const meta = {
    id: 'electronic_ear_muffs',
    name: 'Electronic Ear Protection Muffs',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'foldable_earcups', 'active_noise_cancellation'],
    sceneTags: ['earmuffs', 'headset', 'tactical', 'wearable', 'hearing_protection', 'electronics', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_od', options: ['tactical_od', 'safety_hi_vis', 'stealth_matte', 'desert_fde'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.18, step: 0.02 },
        cupDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasBoomMic: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Comms OD',
            values: { colorway: 'tactical_od', fitClearance: 1.04, cupDepth: 1.0, hasBoomMic: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Slim Storage',
            values: { colorway: 'stealth_matte', fitClearance: 0.96, cupDepth: 0.85, hasBoomMic: false, foldAmount: 0.8, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Hi-Vis Heavy Industrial',
            values: { colorway: 'safety_hi_vis', fitClearance: 1.14, cupDepth: 1.25, hasBoomMic: true, foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Active DSP',
            values: { colorway: 'stealth_matte', fitClearance: 1.06, cupDepth: 1.05, hasBoomMic: true, foldAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Range Low-Profile',
            values: { colorway: 'desert_fde', fitClearance: 1.02, cupDepth: 0.9, hasBoomMic: false, foldAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ballistic_safety_goggles', 'tactical_bump_helmet', 'push_to_talk_radio_pack', 'hard_hat_visor_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_od', 'safety_hi_vis', 'stealth_matte', 'desert_fde'], 'tactical_od');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.18, 1.04);
    const cupDepth = clamp(options.cupDepth, 0.85, 1.25, 1.0);
    const hasBoomMic = options.hasBoomMic !== undefined ? Boolean(options.hasBoomMic) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, cupDepth, hasBoomMic, foldAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_od: {
            shell: '#4B5A43',
            rubber: '#282C30',
            leather: '#35322F',
            steel: '#AEB8C2',
            accent: '#C89B4B',
            led: '#35FF88',
            badgeBg: '#232B21',
            badgeFg: '#D9E2CC'
        },
        safety_hi_vis: {
            shell: '#E86A17',
            rubber: '#24282E',
            leather: '#2E3238',
            steel: '#C4CDD6',
            accent: '#F5C42F',
            led: '#00E5FF',
            badgeBg: '#1E2228',
            badgeFg: '#FFF4D6'
        },
        stealth_matte: {
            shell: '#343A42',
            rubber: '#1E2226',
            leather: '#292D33',
            steel: '#8E99A6',
            accent: '#4F88D6',
            led: '#00E5FF',
            badgeBg: '#171A1F',
            badgeFg: '#C8D8EC'
        },
        desert_fde: {
            shell: '#9C825E',
            rubber: '#342E28',
            leather: '#4A3C2E',
            steel: '#B2B8BE',
            accent: '#D4A24C',
            led: '#FF9E2C',
            badgeBg: '#322A21',
            badgeFg: '#F4E8D1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_od;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRx = Math.max(0.188 * fitClearance, clr.innerRx || 0.202) * S;
    const crownClearY = Math.max(0.036, clr.crownClearY || 0.042) * S;
    const cupThick = 0.056 * S * cupDepth;
    const cupRy = 0.074 * S;
    const cupRz = 0.058 * S;
    const hingeX = innerRx + 0.022 * S;
    const hingeY = -0.076 * S;
    const cupDrop = 0.114 * S;
    const foldRad = foldAmount * (64 * Math.PI / 180);

    const L = strictLayout({
        S,
        innerRx,
        crownClearY,
        bandWidth: 0.044 * S,
        bandThick: 0.016 * S,
        hingeX,
        hingeY,
        cupDrop,
        cupThick,
        cupRy,
        cupRz,
        cushionThick: 0.022 * S,
        capFlatRadius: 0.035 * S,
        decalDiam: 0.056 * S,
        rWire: 0.0046 * S,
        rPin: 0.0075 * S,
        rDial: 0.013 * S,
        rLed: 0.0042 * S,
        rBatCap: 0.014 * S,
        rMicPod: 0.0095 * S,
        foldRad
    });

    const matShell = makeMat('mat_muff_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.46, metalness: 0.06, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_muff_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_muff_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matFoam = makeMat('mat_muff_foam', 'cloth_accent', {
        color: '#202327', roughness: 0.91, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_muff_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_muff_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLed = makeMat('mat_muff_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.8 : 0.32,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.8,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_muff_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.badgeFg;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, cy - h * 0.02);
        ctx.lineTo(w * 0.34, cy - h * 0.02);
        ctx.lineTo(w * 0.40, cy - h * 0.15);
        ctx.lineTo(w * 0.48, cy + h * 0.13);
        ctx.lineTo(w * 0.56, cy - h * 0.11);
        ctx.lineTo(w * 0.63, cy + h * 0.06);
        ctx.lineTo(w * 0.69, cy - h * 0.02);
        ctx.lineTo(w * 0.76, cy - h * 0.02);
        ctx.stroke();

        ctx.fillStyle = pal.badgeFg;
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NRR 26dB', cx, cy - h * 0.25, w * 0.64);
        ctx.fillStyle = pal.accent;
        ctx.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
        ctx.fillText('ACTIVE DSP', cx, cy + h * 0.25, w * 0.64);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.08
    });

    const matCrownDecal = makeCanvasDecal('mat_muff_crown_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76);
        ctx.fillStyle = pal.badgeFg;
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO · AUDIO GUARD', w * 0.5, h * 0.52, w * 0.84);
    }, {
        width: 256,
        height: 64,
        roughness: 0.55,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_od;
        if (matByName.mat_muff_shell) matByName.mat_muff_shell.color.set(p.shell);
        if (matByName.mat_muff_rubber) matByName.mat_muff_rubber.color.set(p.rubber);
        if (matByName.mat_muff_leather) matByName.mat_muff_leather.color.set(p.leather);
        if (matByName.mat_muff_steel) matByName.mat_muff_steel.color.set(p.steel);
        if (matByName.mat_muff_accent) matByName.mat_muff_accent.color.set(p.accent);
        if (matByName.mat_muff_led) {
            matByName.mat_muff_led.color.set(p.led);
            setDayEmissive(matByName.mat_muff_led, p.led, 0.32);
            setNightEmissive(matByName.mat_muff_led, p.led, 1.8);
        }
    });

    // Single primary structural root under animGroup
    const headbandPivot = markNamedPart(mountPivotAtLocal('headband_pivot', animGroup, [0, 0, 0], {
        role: 'headband_root',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-8, 8] }
    }));

    // Sculpted arched headband core + outer leather wrap + inner ribbed cushion + jumper cable
    const archSteps = 12;
    const archPts = [];
    const padPts = [];
    const cablePts = [];
    const archSpanRad = Math.PI * 0.94;
    const archBaseY = L.hingeY + 0.012 * S;
    const archHeight = (L.crownClearY + 0.018 * S) - archBaseY;

    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = (u - 0.5) * archSpanRad;
        const x = Math.sin(ang) * L.hingeX;
        const y = archBaseY + Math.cos(ang) * archHeight;
        archPts.push([x, y, 0]);
        if (i >= 2 && i <= archSteps - 2) {
            const padInset = 0.012 * S;
            padPts.push([Math.sin(ang) * (L.hingeX - padInset), archBaseY + Math.cos(ang) * (archHeight - padInset), 0]);
        }
        const cabInset = 0.004 * S;
        cablePts.push([Math.sin(ang) * (L.hingeX - cabInset), archBaseY + Math.cos(ang) * (archHeight - cabInset), -L.bandWidth * 0.48]);
    }

    const headbandStrap = markNamedPart(makeMesh(
        'headband_outer_wrap',
        makeTaperedTube(archPts, L.bandWidth * 0.5, 24, 10, { profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1] }),
        matLeather
    ));
    const headbandCore = makeMesh(
        'headband_spring_core',
        makeTaperedTube(archPts, L.bandWidth * 0.36, 20, 8, { profile: 'rect', aspect: 0.24, normalHint: [0, 0, 1] }),
        matSteel
    );
    headbandCore.position.set(0, -0.004 * S, 0);

    const headbandPad = markNamedPart(makeMesh(
        'headband_cushion_pad',
        makeTaperedTube(padPts, L.bandWidth * 0.44, 18, 10, { profile: 'd_trim', aspect: 0.42, normalHint: [0, 0, 1] }),
        matFoam
    ));

    const bridgeCable = makeMesh(
        'headband_bridge_cable',
        makeTaperedTube(cablePts, 0.0042 * S, 20, 6, { profile: 'round' }),
        matRubber
    );

    // Crown top plate with decal for top-down polish
    const crownPlate = makeMesh(
        'headband_crown_plate',
        makeRoundedBox(0.088 * S, 0.010 * S, L.bandWidth * 0.86, 0.003 * S, 2, 2.4),
        matRubber
    );
    crownPlate.position.set(0, L.crownClearY + 0.024 * S, 0);
    headbandPivot.add(headbandStrap, headbandCore, headbandPad, bridgeCable, crownPlate);

    mountSurfaceDecal('decal_crown_brand', crownPlate, matCrownDecal, [0.074 * S, L.bandWidth * 0.64], {
        face: '+y',
        shape: 'rect',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: headbandPivot
    });

    // Cushion pad ribs along inner crown arch
    for (let rIdx = -2; rIdx <= 2; rIdx++) {
        const ang = rIdx * 0.24;
        const rib = makeMesh(
            `headband_pad_rib_${rIdx + 3}`,
            makeRoundedBox(0.014 * S, 0.012 * S, L.bandWidth * 0.82, 0.004 * S, 2, 2.4),
            matLeather
        );
        rib.position.set(Math.sin(ang) * (L.hingeX - 0.016 * S), archBaseY + Math.cos(ang) * (archHeight - 0.016 * S), 0);
        rib.rotation.z = -ang;
        headbandPivot.add(rib);
    }

    // Shared acoustic earcup lathe profiles (closed watertight solids along +Y, rotated +/-90 deg Z to point +/-X)
    const shellPairs = [
        [0, 0],
        [L.cupRy * 0.94, 0],
        [L.cupRy * 1.00, L.cupThick * 0.14],
        [L.cupRy * 0.98, L.cupThick * 0.42],
        [L.cupRy * 0.84, L.cupThick * 0.78],
        [L.capFlatRadius * 1.18, L.cupThick * 0.94],
        [L.capFlatRadius, L.cupThick],
        [0, L.cupThick]
    ];
    const cushionPairs = [
        [0, 0],
        [L.cupRy * 0.62, 0],
        [L.cupRy * 0.68, L.cushionThick * 0.35],
        [L.cupRy * 0.78, L.cushionThick * 0.82],
        [L.cupRy * 0.92, L.cushionThick],
        [L.cupRy * 1.02, L.cushionThick * 0.68],
        [L.cupRy * 0.98, L.cushionThick * 0.15],
        [L.cupRy * 0.86, 0],
        [0, 0]
    ];

    const earcupOffsets = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // End-cap collar on headband above hinge
        const bandEndCap = makeMesh(
            `headband_endcap_${side}`,
            makeRoundedBox(0.024 * S, 0.032 * S, L.bandWidth * 1.06, 0.006 * S, 2, 2.4),
            matRubber
        );
        bandEndCap.position.set(sgn * (L.hingeX - 0.004 * S), L.hingeY + 0.024 * S, 0);
        const endCapClip = makeMesh(
            `headband_cable_clip_${side}`,
            makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.003 * S, 2, 2.3),
            matAccent
        );
        endCapClip.position.set(sgn * (L.hingeX - 0.008 * S), L.hingeY + 0.026 * S, -L.bandWidth * 0.50);
        headbandPivot.add(bandEndCap, endCapClip);

        // Hinged earcup pivot (zeroed rest pose; inward fold sunk into makeOffsetGroup)
        const cupPivot = markNamedPart(mountPivotAtLocal(`earcup_${side}_pivot`, headbandPivot, [sgn * L.hingeX, L.hingeY, 0], {
            role: `earcup_fold_${side}`,
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-75, 10] } : { z: [-10, 75] },
            defaultOpenRatio: foldAmount
        }));

        const cupOffset = makeOffsetGroup(cupPivot, `earcup_${side}_offset`, {
            rot: [0, 0, -sgn * L.foldRad]
        });
        earcupOffsets[side] = cupOffset;

        // Hinge knuckle block & pivot pin
        const hingeBlock = makeMesh(
            `hinge_knuckle_${side}`,
            makeRoundedBox(0.026 * S, 0.030 * S, 0.032 * S, 0.007 * S, 2, 2.4),
            matRubber
        );
        const hingePin = makeMesh(
            `hinge_pin_${side}`,
            makeLatheProfile([[0, -0.020 * S], [L.rPin, -0.020 * S], [L.rPin, 0.020 * S], [0, 0.020 * S]], 10),
            matSteel
        );
        hingePin.rotation.x = Math.PI * 0.5;

        const detentSleeve = makeMesh(
            `slider_sleeve_${side}`,
            makeRoundedBox(0.022 * S, 0.024 * S, 0.034 * S, 0.005 * S, 2, 2.4),
            matAccent
        );
        detentSleeve.position.set(0, -0.026 * S, 0);
        cupOffset.add(hingeBlock, hingePin, detentSleeve);

        // Twin stainless-steel telescoping wire yoke forks embracing front & rear of earcup
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'fwd' : 'aft';
            const forkPts = [
                [0, -0.012 * S, zSgn * 0.011 * S],
                [sgn * 0.006 * S, -L.cupDrop * 0.42, zSgn * (L.cupRz * 0.72)],
                [sgn * 0.008 * S, -L.cupDrop * 0.76, zSgn * (L.cupRz * 1.02)],
                [sgn * 0.002 * S, -L.cupDrop, zSgn * (L.cupRz * 0.96)],
                [-sgn * 0.006 * S, -L.cupDrop, zSgn * (L.cupRz * 0.76)]
            ];
            const wireFork = makeMesh(
                `yoke_wire_${side}_${zTag}`,
                makeTaperedTube(forkPts, L.rWire, 14, 8, { profile: 'round' }),
                matSteel
            );
            const trunnionBoss = makeMesh(
                `cup_trunnion_${side}_${zTag}`,
                makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4),
                matRubber
            );
            trunnionBoss.position.set(0, -L.cupDrop, zSgn * (L.cupRz * 0.88));
            cupOffset.add(wireFork, trunnionBoss);
        }

        // Main acoustic earcup housing (oval cross-section via scaleXYZ on lathe)
        const cupShellGeo = makeLatheProfile(shellPairs, 20, [1.0, 1.0, L.cupRz / L.cupRy]);
        const cupShell = markNamedPart(makeMesh(`earcup_shell_${side}`, cupShellGeo, matShell));
        cupShell.rotation.z = -sgn * Math.PI * 0.5;
        cupShell.position.set(-sgn * 0.006 * S, -L.cupDrop, 0);

        // Outer rubberized shock bumper rim
        const bumperGeo = makeLatheProfile([
            [0, 0],
            [L.cupRy * 1.03, 0],
            [L.cupRy * 1.04, 0.014 * S],
            [L.cupRy * 0.96, 0.018 * S],
            [0, 0.018 * S]
        ], 20, [1.0, 1.0, L.cupRz / L.cupRy]);
        const bumperRim = makeMesh(`earcup_bumper_${side}`, bumperGeo, matRubber);
        bumperRim.rotation.z = -sgn * Math.PI * 0.5;
        bumperRim.position.set(-sgn * 0.010 * S, -L.cupDrop, 0);

        // Plush ear-sealing cushion facing inward toward host head
        const cushionGeo = makeLatheProfile(cushionPairs, 20, [1.0, 1.0, L.cupRz / L.cupRy]);
        const earCushion = markNamedPart(makeMesh(`earcup_cushion_${side}`, cushionGeo, matLeather));
        earCushion.rotation.z = sgn * Math.PI * 0.5;
        earCushion.position.set(-sgn * 0.008 * S, -L.cupDrop, 0);

        // Dark inner acoustic driver mesh foam plate recessed inside cushion
        const innerDriver = makeMesh(
            `earcup_driver_foam_${side}`,
            makeRoundedBox(0.010 * S, L.cupRy * 1.15, L.cupRz * 1.15, 0.004 * S, 2, 2.3),
            matFoam
        );
        innerDriver.position.set(-sgn * 0.014 * S, -L.cupDrop, 0);

        // Accent bezel ring framing the outer flat cap
        const capRing = makeMesh(
            `earcup_accent_ring_${side}`,
            makeRoundedBox(0.008 * S, L.capFlatRadius * 2.08, L.capFlatRadius * 2.08, 0.012 * S, 2, 2.5),
            matAccent
        );
        capRing.position.set(sgn * (L.cupThick - 0.010 * S), -L.cupDrop, 0);

        // Forward-facing directional ambient pickup microphone pod (+Z)
        const ambPod = makeMesh(
            `ambient_mic_pod_${side}`,
            makeRecessedPanel(0.024 * S, 0.026 * S, 0.022 * S, 0.005 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }),
            matRubber
        );
        ambPod.position.set(sgn * (L.cupThick * 0.42), -L.cupDrop + 0.014 * S, L.cupRz * 0.78);
        const ambGrille = makeMesh(
            `ambient_mic_grille_${side}`,
            makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.004 * S, 2, 2.3),
            matSteel
        );
        ambGrille.position.set(sgn * (L.cupThick * 0.42), -L.cupDrop + 0.014 * S, L.cupRz * 0.90);

        // Top acoustic vent louvre strip for top-down polish
        const topVent = makeMesh(
            `earcup_top_vent_${side}`,
            makeRoundedBox(L.cupThick * 0.44, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.3),
            matRubber
        );
        topVent.position.set(sgn * (L.cupThick * 0.36), -L.cupDrop + L.cupRy * 0.92, 0);

        cupOffset.add(cupShell, bumperRim, earCushion, innerDriver, capRing, ambPod, ambGrille, topVent);

        // Circular NRR / Active DSP graphic badge on flat outer cap
        mountSurfaceDecal(`decal_nrr_badge_${side}`, cupShell, matBadgeDecal, [L.decalDiam, L.decalDiam], {
            face: side === 'l' ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: cupOffset
        });

        // Analytical OBB collider moving with each earcup
        addCollider({
            name: `col_earcup_${side}`,
            type: 'box',
            parentNode: cupOffset,
            center: [sgn * (L.cupThick * 0.32), -L.cupDrop, 0],
            halfExtents: [(L.cupThick + L.cushionThick) * 0.55, L.cupRy * 1.05, L.cupRz * 1.05],
            layer: 'equipment'
        });
    }

    // Asymmetric Right Earcup (-X) Electronic Control Cluster: knurled volume wheel, gain buttons, LED, battery cap
    const rightCup = earcupOffsets.r;
    const dialPivot = markNamedPart(mountPivotAtLocal(
        'volume_dial_pivot',
        rightCup,
        [-(L.cupThick * 0.48), -L.cupDrop - L.cupRy * 0.42, -L.cupRz * 0.68],
        {
            role: 'rotary_dial',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-180, 180] }
        }
    ));
    const dialWheel = makeMesh(
        'volume_dial_knurl',
        makeBeveledExtrude(makeCogPoints(12, L.rDial, L.rDial * 0.84, 0.5), 0.012 * S, 0.002 * S, { axis: 'x' }),
        matSteel
    );
    const dialDot = makeMesh(
        'volume_dial_led_dot',
        makeRoundedBox(0.004 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 2, 2.2),
        matLed,
        false
    );
    dialDot.position.set(-0.006 * S, L.rDial * 0.55, 0);
    dialPivot.add(dialWheel, dialDot);

    const statusBezel = makeMesh(
        'status_led_bezel',
        makeRoundedBox(0.012 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.3),
        matRubber
    );
    statusBezel.position.set(-(L.cupThick * 0.72), -L.cupDrop + L.cupRy * 0.44, L.cupRz * 0.44);
    const statusLed = markNamedPart(makeMesh(
        'status_power_led',
        makeRoundedBox(0.008 * S, L.rLed * 2.0, L.rLed * 2.0, L.rLed * 0.8, 2, 2.4),
        matLed,
        false
    ));
    statusLed.position.set(-(L.cupThick * 0.78), -L.cupDrop + L.cupRy * 0.44, L.cupRz * 0.44);

    const gainBtnUp = makeMesh(
        'ambient_gain_btn_up',
        makeRoundedBox(0.012 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.3),
        matRubber
    );
    gainBtnUp.position.set(-(L.cupThick * 0.66), -L.cupDrop + 0.014 * S, -L.cupRz * 0.62);
    const gainBtnDn = makeMesh(
        'ambient_gain_btn_dn',
        makeRoundedBox(0.012 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.3),
        matRubber
    );
    gainBtnDn.position.set(-(L.cupThick * 0.66), -L.cupDrop - 0.006 * S, -L.cupRz * 0.62);

    // Waterproof twist battery cap on rear-outer quadrant (back_34 detail)
    const batCap = markNamedPart(makeMesh(
        'battery_cap_housing',
        makeLatheProfile([
            [0, 0],
            [L.rBatCap, 0],
            [L.rBatCap, 0.012 * S],
            [L.rBatCap * 0.85, 0.015 * S],
            [0, 0.015 * S]
        ], 14),
        matAccent
    ));
    batCap.rotation.x = -Math.PI * 0.5;
    batCap.position.set(-(L.cupThick * 0.45), -L.cupDrop + 0.022 * S, -L.cupRz * 0.72);

    const auxPortCollar = makeMesh(
        'comms_aux_port_collar',
        makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.3),
        matSteel
    );
    auxPortCollar.position.set(-(L.cupThick * 0.42), -L.cupDrop - L.cupRy * 0.84, -0.012 * S);

    rightCup.add(statusBezel, statusLed, gainBtnUp, gainBtnDn, batCap, auxPortCollar);

    // Asymmetric Left Earcup (+X) Optional Articulated Tactical Boom Microphone
    if (hasBoomMic) {
        const leftCup = earcupOffsets.l;
        const boomPivot = markNamedPart(mountPivotAtLocal(
            'boom_mic_pivot',
            leftCup,
            [L.cupThick * 0.52, -L.cupDrop - L.cupRy * 0.36, L.cupRz * 0.62],
            {
                role: 'mic_boom',
                kind: 'rigid_pivot',
                order: 'YXZ',
                axes: ['x', 'y'],
                limitsDeg: { x: [-95, 25], y: [-15, 35] }
            }
        ));
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_mic_offset', {
            rot: [-foldAmount * 0.95, 0, 0]
        });

        const boomTurret = makeMesh(
            'boom_swivel_turret',
            makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4),
            matRubber
        );
        const boomScrew = makeMesh(
            'boom_swivel_screw',
            makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]], 10),
            matAccent
        );
        boomScrew.rotation.z = -Math.PI * 0.5;
        boomScrew.position.set(0.009 * S, 0, 0);

        const boomArmPts = [
            [0, 0, 0],
            [0.012 * S, -0.014 * S, 0.056 * S],
            [-0.016 * S, -0.024 * S, 0.128 * S],
            [-0.068 * S, -0.026 * S, 0.172 * S],
            [-0.118 * S, -0.024 * S, 0.192 * S]
        ];
        const boomArm = markNamedPart(makeMesh(
            'boom_gooseneck_arm',
            makeTaperedTube(boomArmPts, [0.0075 * S, 0.0055 * S], 18, 8, { profile: 'round' }),
            matRubber
        ));

        const micTip = boomArmPts[boomArmPts.length - 1];
        const micCapsule = makeMesh(
            'boom_mic_capsule',
            makeRoundedBox(0.018 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.3),
            matSteel
        );
        micCapsule.position.set(micTip[0] + 0.008 * S, micTip[1], micTip[2] - 0.004 * S);

        const micWindscreen = markNamedPart(makeMesh(
            'boom_mic_windscreen',
            makeLatheProfile([
                [0, -0.016 * S],
                [0.011 * S, -0.014 * S],
                [0.014 * S, 0],
                [0.012 * S, 0.015 * S],
                [0, 0.018 * S]
            ], 12),
            matFoam
        ));
        micWindscreen.rotation.z = Math.PI * 0.5;
        micWindscreen.position.set(micTip[0] - 0.010 * S, micTip[1], micTip[2] + 0.002 * S);

        const micRing = makeMesh(
            'boom_mic_accent_ring',
            makeLatheProfile([
                [0, -0.003 * S],
                [0.0125 * S, -0.003 * S],
                [0.0125 * S, 0.003 * S],
                [0, 0.003 * S]
            ], 12),
            matAccent
        );
        micRing.rotation.z = Math.PI * 0.5;
        micRing.position.set(micTip[0] + 0.002 * S, micTip[1], micTip[2] - 0.002 * S);

        boomOffset.add(boomTurret, boomScrew, boomArm, micCapsule, micWindscreen, micRing);
    }

    // Standard headgear attach socket & comms AUX semantic socket
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('comms_aux_port', rightCup, [-(L.cupThick * 0.42), -L.cupDrop - L.cupRy * 0.90, -0.012 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['prop_small']
    });

    // Headband crown analytical collider
    addCollider({
        name: 'col_headband_arch',
        type: 'box',
        parentNode: headbandPivot,
        center: [0, (L.crownClearY + L.hingeY) * 0.5 + 0.02 * S, 0],
        halfExtents: [L.hingeX + 0.018 * S, (L.crownClearY - L.hingeY) * 0.5 + 0.022 * S, L.bandWidth * 0.65],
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