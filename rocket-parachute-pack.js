// Asset: rocket_parachute_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Dual-thruster back-mounted rocket parachute pack with hinged chute hatch,
// deployable pilot chute, gimbaled rocket nozzles, conformed harness straps, and asymmetric altimeter/ripcord.

export const meta = {
    id: 'rocket_parachute_pack',
    name: 'Rocket Parachute Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'openable_chute_hatch', 'rocket_boost'],
    sceneTags: ['backpack', 'jetpack', 'parachute', 'rocket', 'wearable', 'back_mount', 'scifi', 'adventure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'aero_rescue',
            options: ['aero_rescue', 'orbital_cobalt', 'stealth_ops']
        },
        strapMode: {
            type: 'select',
            group: 'structure',
            default: 'worn',
            options: ['worn', 'tucked']
        },
        pauldronsTier: {
            type: 'number',
            group: 'proportion',
            default: 2,
            min: 1,
            max: 3,
            step: 1
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
        },
        hasStabilizerFins: {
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
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Aero Rescue Ready',
            values: {
                colorway: 'aero_rescue',
                strapMode: 'worn',
                pauldronsTier: 2,
                openAmount: 0.0,
                hasStabilizerFins: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Stealth Compact Tucked',
            values: {
                colorway: 'stealth_ops',
                strapMode: 'tucked',
                pauldronsTier: 1,
                openAmount: 0.0,
                hasStabilizerFins: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Orbital Heavy Pack',
            values: {
                colorway: 'orbital_cobalt',
                strapMode: 'worn',
                pauldronsTier: 3,
                openAmount: 0.25,
                hasStabilizerFins: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Drop Deployed',
            values: {
                colorway: 'aero_rescue',
                strapMode: 'worn',
                pauldronsTier: 2,
                openAmount: 1.0,
                hasStabilizerFins: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Orbital Chute Pop',
            values: {
                colorway: 'orbital_cobalt',
                strapMode: 'tucked',
                pauldronsTier: 2,
                openAmount: 0.75,
                hasStabilizerFins: true,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: [
        'pilot_flight_helmet',
        'tactical_flight_goggles',
        'thruster_flame_vfx',
        'skydiver_glider_wings'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_rescue', 'orbital_cobalt', 'stealth_ops'], 'aero_rescue');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasStabilizerFins, nightMode, scale: S });

    const PALETTES = {
        aero_rescue: {
            shell: '#E85D2A',
            canvas: '#EEF5FB',
            leather: '#5A3A22',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            chute: '#FF9E2C',
            core: '#00E5FF',
            badgeBg: '#2E333B'
        },
        orbital_cobalt: {
            shell: '#2F6FD6',
            canvas: '#DCE6F2',
            leather: '#3A414A',
            metal: '#C4D0DC',
            brass: '#D4A24C',
            chute: '#E85D2A',
            core: '#FF9E2C',
            badgeBg: '#1D293D'
        },
        stealth_ops: {
            shell: '#3A414A',
            canvas: '#3B8C5A',
            leather: '#2E333B',
            metal: '#7A828E',
            brass: '#C89B46',
            chute: '#E85D2A',
            core: '#FF3B6B',
            badgeBg: '#22262C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_rescue;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.022 * S, (clr.mountZ ?? 0.022) * S),
        backClearZ: Math.max(0.030 * S, (clr.backClearZ ?? 0.032) * S),
        torsoHalfW: (clr.torsoHalfW ?? 0.165) * S,
        shoulderBridgeY: (clr.shoulderBridgeY ?? 0.22) * S,
        plateW: 0.26 * S,
        plateH: 0.36 * S,
        plateD: 0.028 * S,
        swayY: 0.12 * S,
        packW: 0.23 * S,
        packH: 0.34 * S,
        packD: 0.145 * S,
        packCenterY: -0.11 * S,
        packCenterZ: 0.095 * S,
        podX: 0.168 * S,
        podY: -0.10 * S,
        podZ: 0.105 * S,
        podH: 0.36 * S,
        rTank: 0.066 * S,
        nozzlePivotY: -0.285 * S,
        nozzleH: 0.115 * S,
        rNozzleTop: 0.042 * S,
        rNozzleBot: 0.064 * S,
        chuteLidHingeY: 0.066 * S,
        chuteLidHingeZ: 0.026 * S,
        lidW: 0.218 * S,
        lidH: 0.052 * S,
        lidD: 0.142 * S,
        rCore: 0.034 * S,
        rRivet: 0.008 * S,
        rDial: 0.032 * S,
        chuteSlideMax: 0.14 * S
    });

    const matShell = makeMat('mat_rocket_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.42,
        metalness: 0.08,
        clearcoat: 0.24,
        clearcoatRoughness: 0.35
    });
    const matCanvas = makeMat('mat_pack_canvas', 'cloth_accent', {
        color: pal.canvas,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matChute = makeMat('mat_chute_canopy', 'cloth_accent', {
        color: pal.chute,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matMetal = makeMat('mat_metal_frame', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.85
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_glass_dome', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        depthWrite: false
    });
    const matCore = makeMat('mat_thruster_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalBadge = makeCanvasDecal('mat_decal_mission_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 36);
        ctx.fill();
        ctx.lineWidth = 12;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.fillStyle = pal.shell;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 68);
        ctx.lineTo(w * 0.72, 165);
        ctx.lineTo(w * 0.5, 138);
        ctx.lineTo(w * 0.28, 165);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.canvas;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERO-07', w * 0.5, h * 0.72, w - 80);

        ctx.fillStyle = pal.core;
        ctx.fillRect(w * 0.24, h * 0.83, w * 0.52, 14);
    }, {
        size: 256,
        roughness: 0.48,
        metalness: 0.08,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.35
    });

    const decalAltimeter = makeCanvasDecal('mat_decal_altimeter', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 5;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.shell;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.52, cy - rad * 0.46);
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALT', cx, cy + rad * 0.48, rad * 1.1);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.12,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_rescue;
        if (matByName.mat_rocket_shell) matByName.mat_rocket_shell.color.set(p.shell);
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_chute_canopy) matByName.mat_chute_canopy.color.set(p.chute);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_metal_frame) matByName.mat_metal_frame.color.set(p.metal);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(p.core);
            setDayEmissive(matByName.mat_thruster_core, p.core, 0.30);
            setNightEmissive(matByName.mat_thruster_core, p.core, 1.55);
        }
    });

    // ---- 1. Backplate & Harness Straps (Mounted on animGroup at z = 0..-Z interface) ----
    const backPlate = markNamedPart(makeMesh(
        'harness_backplate',
        makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, 2.4),
        matDarkMetal
    ));
    backPlate.position.set(0, 0.0, L.mountZ);
    animGroup.add(backPlate);

    for (const [idx, yPad] of [-0.095 * S, 0.085 * S].entries()) {
        const pad = makeMesh(
            `lumbar_cushion_${idx + 1}`,
            makeRoundedBox(L.plateW * 0.84, 0.115 * S, 0.022 * S, 0.010 * S, 2, 2.5),
            matLeather
        );
        pad.position.set(0, yPad, L.mountZ - 0.012 * S);
        animGroup.add(pad);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const rail = makeMesh(
            `spine_rail_${side}`,
            makeRoundedBox(0.026 * S, L.plateH * 0.92, 0.026 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        rail.position.set(sgn * (L.plateW * 0.34), 0, L.mountZ + 0.010 * S);
        animGroup.add(rail);

        const claspTop = makeMesh(
            `harness_clasp_top_${side}`,
            makeRoundedBox(0.044 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        claspTop.position.set(sgn * (L.plateW * 0.36), 0.135 * S, L.mountZ + 0.004 * S);
        animGroup.add(claspTop);

        const claspBot = makeMesh(
            `harness_clasp_bot_${side}`,
            makeRoundedBox(0.044 * S, 0.030 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        claspBot.position.set(sgn * (L.plateW * 0.36), -0.135 * S, L.mountZ + 0.004 * S);
        animGroup.add(claspBot);

        if (strapMode === 'worn') {
            const startAnchor = [sgn * (L.plateW * 0.36), 0.135 * S, L.mountZ];
            const endAnchor = [sgn * (L.plateW * 0.38), -0.135 * S, L.mountZ];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${side}`, strapGeo, matLeather));
            animGroup.add(strapMesh);
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${side}`,
                makeTaperedTube(
                    [
                        [sgn * (L.plateW * 0.36), 0.13 * S, L.mountZ],
                        [sgn * (L.plateW * 0.42), 0.04 * S, L.mountZ - 0.018 * S],
                        [sgn * (L.plateW * 0.40), -0.06 * S, L.mountZ - 0.018 * S],
                        [sgn * (L.plateW * 0.36), -0.13 * S, L.mountZ]
                    ],
                    [0.014 * S, 0.015 * S, 0.015 * S, 0.014 * S],
                    12,
                    8,
                    { profile: 'strap', aspect: 0.45 }
                ),
                matLeather
            );
            animGroup.add(tuckedLoop);
        }
    }

    if (strapMode === 'worn') {
        const chestStart = [-L.plateW * 0.38, 0.02 * S, L.mountZ];
        const chestEnd = [L.plateW * 0.38, 0.02 * S, L.mountZ];
        const chestGeo = makeTorsoConformedStrap(clr, chestStart, chestEnd, {
            mode: 'cross_chest',
            strapWidth: 0.032 * S,
            strapThick: 0.010 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        animGroup.add(makeMesh('chest_harness_strap', chestGeo, matLeather));
    }

    // ---- 2. Main Articulated Pack Sway Pivot (Strict -4 deg X cap prevents torso clip) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Central Parachute Container Body
    const chuteHousing = markNamedPart(makeMesh(
        'parachute_housing_body',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 3, 2.5, 0.94),
        matCanvas
    ));
    chuteHousing.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(chuteHousing);

    // Armored Lower Bumper Collar on Parachute Housing
    const lowerBumper = makeMesh(
        'parachute_lower_bumper',
        makeRoundedBox(L.packW + 0.018 * S, 0.068 * S, L.packD + 0.016 * S, 0.018 * S, 2, 2.4),
        matShell
    );
    lowerBumper.position.set(0, L.packCenterY - L.packH * 0.40, L.packCenterZ);
    packSwayPivot.add(lowerBumper);

    // Top Recessed Parachute Compartment Bay (revealed when hatch opens)
    const chuteBay = markNamedPart(makeMesh(
        'parachute_recessed_bay',
        makeRecessedPanel(L.packW * 0.90, 0.056 * S, L.packD * 0.88, 0.018 * S, 0.040 * S, 0.008 * S, { upAxis: '+y' }),
        matDarkMetal
    ));
    chuteBay.position.set(0, L.packCenterY + L.packH * 0.44, L.packCenterZ);
    packSwayPivot.add(chuteBay);

    // Deployable Pilot Chute & Packed Canopy Bundle (Prismatic Slide)
    const chutePackPivot = markNamedPart(mountPivotAtLocal('chute_pack_pivot', packSwayPivot, [0, L.packCenterY + L.packH * 0.45, L.packCenterZ], {
        role: 'chute_deploy',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.chuteSlideMax] },
        defaultOpenRatio: openAmount
    }));
    const chuteSlideOffset = makeOffsetGroup(chutePackPivot, 'chute_deploy_offset', {
        pos: [0, openAmount * L.chuteSlideMax, 0]
    });

    const packedCanopy = markNamedPart(makeMesh(
        'parachute_packed_canopy',
        makeSmoothBlob(0.068 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.82, seed: 17 }),
        matChute
    ));
    packedCanopy.position.set(0, 0.010 * S, 0);
    chuteSlideOffset.add(packedCanopy);

    for (const sgnBand of [-1, 1]) {
        const riserCord = makeMesh(
            `chute_riser_cord_${sgnBand < 0 ? 'l' : 'r'}`,
            makeTaperedTube(
                [
                    [sgnBand * 0.052 * S, -0.025 * S, 0],
                    [sgnBand * 0.058 * S, 0.012 * S, 0.010 * S],
                    [sgnBand * 0.022 * S, 0.044 * S, 0]
                ],
                [0.006 * S, 0.006 * S, 0.005 * S],
                8,
                6
            ),
            matCanvas
        );
        chuteSlideOffset.add(riserCord);
    }

    const pilotCap = makeMesh(
        'parachute_pilot_cap',
        makeLatheProfile([
            [0, 0],
            [0.044 * S, 0.004 * S],
            [0.040 * S, 0.020 * S],
            [0.018 * S, 0.032 * S],
            [0, 0.035 * S]
        ], 14),
        matShell
    );
    pilotCap.position.set(0, 0.030 * S, 0);
    chuteSlideOffset.add(pilotCap);

    // ---- 3. Hinged Parachute Deployment Hatch Lid (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.chuteLidHingeY, L.chuteLidHingeZ], {
        role: 'chute_hatch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapLidOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_open_offset', {
        rot: [-openAmount * 1.48, 0, 0]
    });

    const lidShell = markNamedPart(makeMesh(
        'parachute_hatch_lid',
        makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.018 * S, 2, 2.5, 0.88),
        matShell
    ));
    lidShell.position.set(0, L.lidH * 0.45, L.lidD * 0.48);
    flapLidOpenOffset.add(lidShell);

    for (const sgnRib of [-1, 1]) {
        const lidRib = makeMesh(
            `hatch_rib_${sgnRib < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.020 * S, 0.018 * S, L.lidD * 0.78, 0.006 * S, 2, 2.3),
            matMetal
        );
        lidRib.position.set(sgnRib * 0.062 * S, L.lidH * 0.92, L.lidD * 0.48);
        flapLidOpenOffset.add(lidRib);

        const hingeKnuckle = makeMesh(
            `hatch_hinge_knuckle_${sgnRib < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.3),
            matBrass
        );
        hingeKnuckle.position.set(sgnRib * 0.066 * S, 0, 0.006 * S);
        flapLidOpenOffset.add(hingeKnuckle);
    }

    const lidLatch = makeMesh(
        'hatch_front_latch',
        makeRoundedBox(0.068 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    lidLatch.position.set(0, L.lidH * 0.35, L.lidD * 0.98);
    flapLidOpenOffset.add(lidLatch);

    const lidHandle = makeMesh(
        'hatch_pull_handle',
        makeTaperedTube(
            [
                [-0.042 * S, L.lidH * 0.92, L.lidD * 0.62],
                [-0.036 * S, L.lidH * 1.42, L.lidD * 0.62],
                [0.036 * S, L.lidH * 1.42, L.lidD * 0.62],
                [0.042 * S, L.lidH * 0.92, L.lidD * 0.62]
            ],
            0.007 * S,
            12,
            8
        ),
        matDarkMetal
    );
    flapLidOpenOffset.add(lidHandle);

    // ---- 4. Central Propellant Core (core_pivot) + Mission Badge Decal ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.packCenterY + 0.045 * S, L.packCenterZ + L.packD * 0.50], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreBezel = makeMesh(
        'core_pressure_bezel',
        makeLatheProfile([
            [0, 0],
            [L.rCore * 1.38, 0],
            [L.rCore * 1.32, 0.022 * S],
            [L.rCore * 0.96, 0.026 * S],
            [0, 0.020 * S]
        ], 16),
        matBrass
    );
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);

    const coreCell = markNamedPart(makeMesh(
        'propellant_core_cell',
        makeLatheProfile([
            [0, 0.004 * S],
            [L.rCore * 0.88, 0.008 * S],
            [L.rCore * 0.84, 0.026 * S],
            [L.rCore * 0.45, 0.038 * S],
            [0, 0.042 * S]
        ], 14),
        matCore,
        false
    ));
    coreCell.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCell);

    const coreGlass = makeMesh(
        'core_glass_dome',
        makeLatheProfile([
            [0, 0.008 * S],
            [L.rCore * 1.06, 0.012 * S],
            [L.rCore * 0.98, 0.034 * S],
            [L.rCore * 0.56, 0.048 * S],
            [0, 0.052 * S]
        ], 16),
        matGlass,
        false
    );
    coreGlass.rotation.x = Math.PI * 0.5;
    corePivot.add(coreGlass);

    mountSurfaceDecal('mission_badge_decal', chuteHousing, decalBadge, [0.115 * S, 0.115 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -0.072 * S],
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // ---- 5. Twin Rocket Booster Tanks, Fuel Pipes, Stabilizer Fins & Gimbaled Nozzles ----
    // Back-Mount Handedness Iron Law: local -X = Left (_l_), local +X = Right (_r_)
    const tankLatheGeo = makeLatheProfile([
        [0, -L.podH * 0.48],
        [L.rTank * 0.72, -L.podH * 0.48],
        [L.rTank * 0.96, -L.podH * 0.36],
        [L.rTank, -L.podH * 0.24],
        [L.rTank, L.podH * 0.24],
        [L.rTank * 0.90, L.podH * 0.36],
        [L.rTank * 0.58, L.podH * 0.46],
        [L.rTank * 0.24, L.podH * 0.51],
        [0, L.podH * 0.52]
    ], 18);

    const nozzleLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleTop * 0.78, -L.nozzleH * 0.28],
        [L.rNozzleBot * 0.84, -L.nozzleH * 0.65],
        [L.rNozzleBot, -L.nozzleH],
        [L.rNozzleBot * 0.72, -L.nozzleH],
        [0, -L.nozzleH * 0.32]
    ], 18);

    const finPoints = [
        [0, -0.085 * S],
        [0.095 * S, -0.105 * S],
        [0.105 * S, -0.045 * S],
        [0.025 * S, 0.075 * S],
        [0, 0.080 * S]
    ];
    const finGeo = makeBeveledExtrude(finPoints, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const tx = sgn * L.podX;

        const tankMesh = markNamedPart(makeMesh(`rocket_tank_${side}`, tankLatheGeo, matShell));
        tankMesh.position.set(tx, L.podY, L.podZ);
        packSwayPivot.add(tankMesh);

        // Nosecone cap & glowing beacon tip
        const noseCap = makeMesh(
            `rocket_nose_cap_${side}`,
            makeLatheProfile([
                [0, 0],
                [L.rTank * 0.62, 0],
                [L.rTank * 0.48, 0.028 * S],
                [L.rTank * 0.22, 0.048 * S],
                [0, 0.054 * S]
            ], 14),
            matMetal
        );
        noseCap.position.set(tx, L.podY + L.podH * 0.43, L.podZ);
        packSwayPivot.add(noseCap);

        const noseBeacon = makeMesh(
            `rocket_beacon_${side}`,
            makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.006 * S, 2, 2.5),
            matCore,
            false
        );
        noseBeacon.position.set(tx, L.podY + L.podH * 0.56, L.podZ);
        packSwayPivot.add(noseBeacon);

        // Upper & Lower Tank Structural Clamps + Struts into Parachute Housing
        for (const [bIdx, yOff] of [-0.088 * S, 0.088 * S].entries()) {
            const clampBand = makeMesh(
                `tank_clamp_${side}_${bIdx + 1}`,
                makeLatheProfile([
                    [0, -0.016 * S],
                    [L.rTank + 0.009 * S, -0.016 * S],
                    [L.rTank + 0.011 * S, 0],
                    [L.rTank + 0.009 * S, 0.016 * S],
                    [0, 0.016 * S]
                ], 16),
                matMetal
            );
            clampBand.position.set(tx, L.podY + yOff, L.podZ);
            packSwayPivot.add(clampBand);

            makeStrutBetween(
                `tank_strut_${side}_${bIdx + 1}`,
                [sgn * (L.packW * 0.44), L.podY + yOff, L.packCenterZ],
                [tx, L.podY + yOff, L.podZ],
                [0.018 * S, 0.018 * S],
                matDarkMetal,
                { embed: 0.018 * S, radialSeg: 8, parent: packSwayPivot }
            );

            const rivet = makeMesh(
                `tank_rivet_${side}_${bIdx + 1}`,
                makeRoundedBox(L.rRivet * 2.1, L.rRivet * 2.1, L.rRivet * 1.8, L.rRivet * 0.6, 1, 2.2),
                matBrass
            );
            rivet.position.set(tx, L.podY + yOff, L.podZ + L.rTank + 0.010 * S);
            packSwayPivot.add(rivet);
        }

        // Curved Pressurized Fuel Feed Pipe from Central Manifold to Rocket Tank
        const fuelPipe = makeMesh(
            `fuel_pipe_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.032 * S, L.packCenterY + 0.045 * S, L.packCenterZ + L.packD * 0.44],
                    [sgn * 0.095 * S, L.packCenterY + 0.075 * S, L.packCenterZ + L.packD * 0.56],
                    [tx, L.podY + 0.125 * S, L.podZ + L.rTank * 0.68]
                ],
                0.011 * S,
                12,
                8
            ),
            matBrass
        );
        packSwayPivot.add(fuelPipe);

        // Optional Swept Aerodynamic Stabilizer Fins (Structure Knob)
        if (hasStabilizerFins) {
            const finMesh = markNamedPart(makeMesh(`stabilizer_fin_${side}`, finGeo, matMetal));
            finMesh.position.set(tx + sgn * (L.rTank - 0.012 * S), L.podY - 0.04 * S, L.podZ);
            if (side === 'l') {
                finMesh.rotation.y = Math.PI;
            }
            packSwayPivot.add(finMesh);

            const winglet = makeMesh(
                `stabilizer_winglet_${side}`,
                makeRoundedBox(0.016 * S, 0.068 * S, 0.036 * S, 0.005 * S, 2, 2.3),
                matShell
            );
            winglet.position.set(tx + sgn * (L.rTank + 0.088 * S), L.podY - 0.115 * S, L.podZ);
            packSwayPivot.add(winglet);
        }

        // Gimbaled Rocket Thruster Nozzle Pivot
        const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, [tx, L.nozzlePivotY, L.podZ], {
            role: 'thruster_gimbal',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-25, 25] }
        }));

        const gimbalCollar = makeMesh(
            `thruster_gimbal_collar_${side}`,
            makeRoundedBox(L.rNozzleTop * 2.3, 0.026 * S, L.rNozzleTop * 2.3, 0.008 * S, 2, 2.4),
            matBrass
        );
        gimbalCollar.position.set(0, 0.006 * S, 0);
        thrusterPivot.add(gimbalCollar);

        const nozzleMesh = markNamedPart(makeMesh(`thruster_nozzle_${side}`, nozzleLatheGeo, matDarkMetal));
        thrusterPivot.add(nozzleMesh);

        const nozzleGlow = makeMesh(
            `thruster_throat_core_${side}`,
            makeLatheProfile([
                [0, -L.nozzleH * 0.25],
                [L.rNozzleBot * 0.62, -L.nozzleH * 0.55],
                [L.rNozzleBot * 0.68, -L.nozzleH * 0.88],
                [0, -L.nozzleH * 0.90]
            ], 14),
            matCore,
            false
        );
        thrusterPivot.add(nozzleGlow);

        addSocket(`thruster_fx_${side}`, thrusterPivot, [0, -L.nozzleH, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

    // ---- 6. Asymmetric Hero Details: Left Altimeter Pod + Antenna & Right Ripcord Handle ----
    // Left (-X) Upper Telemetry / Altimeter Pod & Whip Antenna
    const altPod = markNamedPart(makeMesh(
        'altimeter_telemetry_pod',
        makeRoundedBox(0.068 * S, 0.072 * S, 0.052 * S, 0.014 * S, 2, 2.4),
        matDarkMetal
    ));
    altPod.position.set(-L.packW * 0.44, L.packCenterY + L.packH * 0.24, L.packCenterZ + 0.042 * S);
    packSwayPivot.add(altPod);

    mountSurfaceDecal('altimeter_dial_decal', altPod, decalAltimeter, [L.rDial * 1.85, L.rDial * 1.85], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    const antennaWhip = makeMesh(
        'telemetry_antenna_whip',
        makeTaperedTube(
            [
                [-L.packW * 0.46, L.packCenterY + L.packH * 0.34, L.packCenterZ + 0.036 * S],
                [-L.packW * 0.50, L.packCenterY + L.packH * 0.68, L.packCenterZ + 0.022 * S],
                [-L.packW * 0.54, L.packCenterY + L.packH * 0.92, L.packCenterZ + 0.010 * S]
            ],
            [0.008 * S, 0.005 * S, 0.003 * S],
            10,
            6
        ),
        matMetal
    );
    packSwayPivot.add(antennaWhip);

    const antennaTip = makeMesh(
        'telemetry_antenna_tip',
        makeRoundedBox(0.015 * S, 0.015 * S, 0.015 * S, 0.006 * S, 1, 2.5),
        matCore,
        false
    );
    antennaTip.position.set(-L.packW * 0.54, L.packCenterY + L.packH * 0.92, L.packCenterZ + 0.010 * S);
    packSwayPivot.add(antennaTip);

    // Right (+X) Ripcord Release Holster, Braided Cable & Brass D-Ring Handle
    const ripcordHolster = makeMesh(
        'ripcord_holster_clip',
        makeRoundedBox(0.036 * S, 0.064 * S, 0.038 * S, 0.009 * S, 2, 2.4),
        matLeather
    );
    ripcordHolster.position.set(L.packW * 0.48, L.packCenterY + 0.03 * S, L.packCenterZ + 0.048 * S);
    packSwayPivot.add(ripcordHolster);

    const ripcordCable = makeMesh(
        'ripcord_braided_cable',
        makeTaperedTube(
            [
                [L.packW * 0.48, L.packCenterY + 0.06 * S, L.packCenterZ + 0.048 * S],
                [L.packW * 0.42, L.packCenterY + 0.14 * S, L.packCenterZ + 0.068 * S],
                [0.035 * S, L.chuteLidHingeY + 0.015 * S, L.packCenterZ + L.packD * 0.46]
            ],
            0.0065 * S,
            12,
            6
        ),
        matMetal
    );
    packSwayPivot.add(ripcordCable);

    const ripcordHandle = markNamedPart(makeMesh(
        'ripcord_pull_ring',
        makeTaperedTube(
            [
                [L.packW * 0.48, L.packCenterY - 0.005 * S, L.packCenterZ + 0.052 * S],
                [L.packW * 0.56, L.packCenterY - 0.042 * S, L.packCenterZ + 0.062 * S],
                [L.packW * 0.53, L.packCenterY - 0.088 * S, L.packCenterZ + 0.056 * S],
                [L.packW * 0.46, L.packCenterY - 0.052 * S, L.packCenterZ + 0.048 * S],
                [L.packW * 0.48, L.packCenterY - 0.005 * S, L.packCenterZ + 0.052 * S]
            ],
            0.009 * S,
            14,
            8
        ),
        matBrass
    ));
    packSwayPivot.add(ripcordHandle);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOpenOffset, [0, L.lidH * 1.05, L.lidD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_backplate',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.mountZ],
        halfExtents: [L.plateW * 0.52, L.plateH * 0.52, L.plateD * 0.75],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.packCenterY - 0.03 * S, L.packCenterZ],
        halfExtents: [
            L.podX + L.rTank + (hasStabilizerFins ? 0.095 * S : 0.015 * S),
            L.podH * 0.62,
            L.packD * 0.62
        ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_chute_lid',
        type: 'box',
        parentNode: flapLidOpenOffset,
        center: [0, L.lidH * 0.5, L.lidD * 0.48],
        halfExtents: [L.lidW * 0.52, L.lidH * 0.60, L.lidD * 0.52],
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